/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CodeFile } from '../types';

export const kotlinCodeTemplates: CodeFile[] = [
  {
    name: 'SuratModels.kt',
    path: 'app/src/main/java/id/platform46/forandseek/data/model/SuratModels.kt',
    language: 'kotlin',
    description: 'Data class untuk serialisasi request dan response pengajuan surat digital berbasis JSON.',
    code: `package id.platform46.forandseek.data.model

import com.google.gson.annotations.SerializedName

/**
 * Representasi Request pengajuan Surat Elektronik SID
 * Sesuai dengan spesifikasi REST API desa.
 */
data class SuratRequest(
    @SerializedName("nik_pemohon") val nikPemohon: String,
    @SerializedName("jenis_surat") val jenisSurat: String,
    @SerializedName("keperluan") val keperluan: String,
    @SerializedName("data_tambahan") val dataTambahan: Map<String, String>,
    @SerializedName("dokumen_lampiran") val dokumenLampiran: List<String>
)

/**
 * Representasi Item Surat dalam riwayat layanan kependudukan
 */
data class SuratResponse(
    @SerializedName("id") val id: String,
    @SerializedName("nik_pemohon") val nikPemohon: String,
    @SerializedName("jenis_surat") val jenisSurat: String,
    @SerializedName("keperluan") val keperluan: String,
    @SerializedName("status") val status: String, // Diajukan, Verifikasi, Diproses, Selesai
    @SerializedName("nomor_surat") val nomorSurat: String?,
    @SerializedName("catatan_petugas") val catatanPetugas: String?,
    @SerializedName("tanggal_pengajuan") val tanggalPengajuan: String
)
`
  },
  {
    name: 'DesaApiService.kt',
    path: 'app/src/main/java/id/platform46/forandseek/data/remote/DesaApiService.kt',
    language: 'kotlin',
    description: 'Interface Retrofit untuk berkomunikasi dengan Backend API ForAndSeek-Mobile.',
    code: `package id.platform46.forandseek.data.remote

import id.platform46.forandseek.data.model.SuratRequest
import id.platform46.forandseek.data.model.SuratResponse
import id.platform46.forandseek.data.model.AduanRequest
import id.platform46.forandseek.data.model.AduanResponse
import id.platform46.forandseek.data.model.BeritaResponse
import retrofit2.http.*

interface DesaApiService {
    
    @GET("api/berita")
    async fun getBerita(
        @Query("kategori") kategori: String? = null
    ): List<BeritaResponse>

    @POST("api/surat")
    async fun postSurat(
        @Body request: SuratRequest
    ): ResponseEnvelope<SuratResponse>

    @GET("api/surat/riwayat/{nik}")
    async fun getRiwayatSurat(
        @Path("nik") nik: String
    ): List<SuratResponse>

    @POST("api/aduan")
    async fun postAduan(
        @Body request: AduanRequest
    ): ResponseEnvelope<AduanResponse>

    @GET("api/aduan")
    async fun getDaftarAduan(): List<AduanResponse>
}

data class ResponseEnvelope<T>(
    val success: Boolean,
    val message: String,
    val data: T
)
`
  },
  {
    name: 'DesaRepository.kt',
    path: 'app/src/main/java/id/platform46/forandseek/data/repository/DesaRepository.kt',
    language: 'kotlin',
    description: 'Repository Pattern sebagai single source of truth data (Offline-First caching / Network).',
    code: `package id.platform46.forandseek.data.repository

import id.platform46.forandseek.data.remote.DesaApiService
import id.platform46.forandseek.data.model.SuratRequest
import id.platform46.forandseek.data.model.SuratResponse
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.flow
import javax.inject.Inject
import javax.inject.Singleton

@Singleton
class DesaRepository @Inject constructor(
    private val apiService: DesaApiService
) {
    /**
     * Mengajukan surat baru ke server, dibungkus Result-sealed class untuk error handling aman.
     */
    fun ajukanSurat(request: SuratRequest): Flow<Resource<SuratResponse>> = flow {
        emit(Resource.Loading())
        try {
            val response = apiService.postSurat(request)
            if (response.success) {
                emit(Resource.Success(response.data))
            } else {
                emit(Resource.Error(response.message))
            }
        } catch (e: Exception) {
            emit(Resource.Error(e.localizedMessage ?: "Terjadi kesalahan jaringan"))
        }
    }

    /**
     * Memanggil riwayat surat aktif berdasarkan NIK
     */
    fun getRiwayatSurat(nik: String): Flow<Resource<List<SuratResponse>>> = flow {
        emit(Resource.Loading())
        try {
            val list = apiService.getRiwayatSurat(nik)
            emit(Resource.Success(list))
        } catch (e: Exception) {
            emit(Resource.Error(e.localizedMessage ?: "Gagal mengambil riwayat"))
        }
    }
}

sealed class Resource<T> {
    class Success<T>(val data: T) : Resource<T>()
    class Error<T>(val message: String) : Resource<T>()
    class Loading<T> : Resource<T>()
}
`
  },
  {
    name: 'LayananViewModel.kt',
    path: 'app/src/main/java/id/platform46/forandseek/viewmodel/LayananViewModel.kt',
    language: 'kotlin',
    description: 'ViewModel mengelola status UI StateFlow untuk screen Jetpack Compose.',
    code: `package id.platform46.forandseek.viewmodel

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import dagger.hilt.android.lifecycle.HiltViewModel
import id.platform46.forandseek.data.model.SuratRequest
import id.platform46.forandseek.data.model.SuratResponse
import id.platform46.forandseek.data.repository.DesaRepository
import id.platform46.forandseek.data.repository.Resource
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.collectLatest
import kotlinx.coroutines.launch
import javax.inject.Inject

@HiltViewModel
class LayananViewModel @Inject constructor(
    private val repository: DesaRepository
) : ViewModel() {

    private val _submissionState = MutableStateFlow<UiState<SuratResponse>>(UiState.Idle)
    val submissionState: StateFlow<UiState<SuratResponse>> = _submissionState

    private val _riwayatState = MutableStateFlow<UiState<List<SuratResponse>>>(UiState.Idle)
    val riwayatState: StateFlow<UiState<List<SuratResponse>>> = _riwayatState

    fun kirimPermohonanSurat(
        nik: String,
        jenisSurat: String,
        keperluan: String,
        dataTambahan: Map<String, String>
    ) {
        val req = SuratRequest(nik, jenisSurat, keperluan, dataTambahan, emptyList())
        viewModelScope.launch {
            repository.ajukanSurat(req).collectLatest { res ->
                _submissionState.value = when (res) {
                    is Resource.Success -> UiState.Success(res.data)
                    is Resource.Error -> UiState.Error(res.message)
                    is Resource.Loading -> UiState.Loading
                }
            }
        }
    }

    fun muatRiwayat(nik: String) {
        viewModelScope.launch {
            repository.getRiwayatSurat(nik).collectLatest { res ->
                _riwayatState.value = when (res) {
                    is Resource.Success -> UiState.Success(res.data)
                    is Resource.Error -> UiState.Error(res.message)
                    is Resource.Loading -> UiState.Loading
                }
            }
        }
    }
}

sealed interface UiState<out T> {
    object Idle : UiState<Nothing>
    object Loading : UiState<Nothing>
    data class Success<out T>(val data: T) : UiState<T>
    data class Error(val message: String) : UiState<Nothing>
}
`
  },
  {
    name: 'LayananScreen.kt',
    path: 'app/src/main/java/id/platform46/forandseek/ui/screens/LayananScreen.kt',
    language: 'kotlin',
    description: 'Interface modern Android menggunakan Jetpack Compose, Material 3, dan feedback validasi.',
    code: `package id.platform46.forandseek.ui.screens

import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import id.platform46.forandseek.viewmodel.LayananViewModel
import id.platform46.forandseek.viewmodel.UiState

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun LayananScreen(
    viewModel: LayananViewModel,
    userNIK: String,
    onSuccessSubmitted: () -> Unit
) {
    var jenisSurat by remember { mutableStateOf("Surat Keterangan Domisili (SKD)") }
    var keperluan by remember { mutableStateOf("") }
    var errorMsg by remember { mutableStateOf<String?>(null) }

    val submissionState by viewModel.submissionState.collectAsState()
    val scrollState = rememberScrollState()

    Scaffold(
        topBar = {
            TopAppBar(
                title = { Text("Pengajuan Surat Online") },
                colors = TopAppBarDefaults.topAppBarColors(containerColor = MaterialTheme.colorScheme.primaryContainer)
            )
        }
    ) { innerPadding ->
        Column(
            modifier = Modifier
                .padding(innerPadding)
                .padding(16.dp)
                .fillMaxSize()
                .verticalScroll(scrollState),
            verticalArrangement = Arrangement.spacedBy(16.dp)
        ) {
            Text("Ajukan surat administrasi desa Anda dalam hitungan menit tanpa antre.", style = MaterialTheme.typography.bodyMedium)

            // Input NIK (Read-only karena sesuai user yang login)
            OutlinedTextField(
                value = userNIK,
                onValueChange = {},
                label = { Text("NIK Pemohon (Tervalidasi)") },
                modifier = Modifier.fillMaxWidth(),
                enabled = false
            )

            // Pilihan Jenis Surat (Dropdown Sederhana)
            Text("Pilih Jenis Surat:", style = MaterialTheme.typography.titleSmall)
            var expanded by remember { mutableStateOf(false) }
            Box(modifier = Modifier.fillMaxWidth()) {
                Button(onClick = { expanded = true }, modifier = Modifier.fillMaxWidth()) {
                    Text(jenisSurat)
                }
                DropdownMenu(expanded = expanded, onDismissRequest = { expanded = false }) {
                    listOf("SKD", "SKU", "SKTM", "Surat Pengantar").forEach { type ->
                        DropdownMenuItem(
                            text = { Text(type) },
                            onClick = {
                                jenisSurat = type
                                expanded = false
                            }
                        )
                    }
                }
            }

            // Input Keperluan Surat
            OutlinedTextField(
                value = keperluan,
                onValueChange = { 
                    keperluan = it
                    if (it.isNotEmpty()) errorMsg = null
                },
                label = { Text("Keperluan / Alasan Pengajuan") },
                placeholder = { Text("Contoh: Syarat pendaftaran beasiswa anak") },
                modifier = Modifier.fillMaxWidth(),
                isError = errorMsg != null,
                minLines = 3
            )

            if (errorMsg != null) {
                Text(errorMsg!!, color = MaterialTheme.colorScheme.error, style = MaterialTheme.typography.bodySmall)
            }

            // Tombol Kirim Permohonan
            Button(
                onClick = {
                    if (keperluan.trim().isEmpty()) {
                        errorMsg = "Uraian keperluan surat wajib diisi."
                    } else {
                        viewModel.kirimPermohonanSurat(
                            userNIK,
                            jenisSurat,
                            keperluan,
                            mapOf("platform" to "Android-Mobile")
                        )
                    }
                },
                modifier = Modifier.fillMaxWidth(),
                enabled = submissionState !is UiState.Loading
            ) {
                if (submissionState is UiState.Loading) {
                    CircularProgressIndicator(color = MaterialTheme.colorScheme.onPrimary, modifier = Modifier.size(24.dp))
                } else {
                    Text("Kirim Sekarang")
                }
            }

            // Tampilkan Alert Keberhasilan/Error
            when (submissionState) {
                is UiState.Success -> {
                    ToastSuccessFeedback {
                        onSuccessSubmitted()
                    }
                }
                is UiState.Error -> {
                    val msg = (submissionState as UiState.Error).message
                    Text("Gagal mengirim: $msg", color = MaterialTheme.colorScheme.error)
                }
                else -> {}
            }
        }
    }
}

@Composable
fun ToastSuccessFeedback(onComplete: () -> Unit) {
    AlertDialog(
        onDismissRequest = { onComplete() },
        title = { Text("Berhasil Diajukan") },
        text = { Text("Surat Anda akan terverifikasi otomatis dalam 1x24 jam. Pantau status berkala di menu Surat.") },
        confirmButton = {
            TextButton(onClick = { onComplete() }) {
                Text("OK")
            }
        }
    )
}
`
  },
  {
    name: 'BeritaModel.kt',
    path: 'app/src/main/java/id/platform46/forandseek/data/model/BeritaModel.kt',
    language: 'kotlin',
    description: 'Data class untuk model Berita Desa lengkap dengan metadata upvote & views sesuai UU Desa Keterbukaan Informasi.',
    code: `package id.platform46.forandseek.data.model

import com.google.gson.annotations.SerializedName

/**
 * Model data yang merepresentasikan entitas Berita (News) Desa.
 * Menyajikan informasi pembangunan, kegiatan, dan kebijakan untuk transparansi publik.
 */
data class BeritaResponse(
    @SerializedName("id") val id: String,
    @SerializedName("judul") val judul: String,
    @SerializedName("konten") val konten: String,
    @SerializedName("ringkasan") val ringkasan: String,
    @SerializedName("penulis") val penulis: String,
    @SerializedName("kategori") val kategori: String, // Contoh: "Pembangunan", "Kegiatan", "Pengumuman"
    @SerializedName("url_gambar") val urlGambar: String?,
    @SerializedName("tanggal_publikasi") val tanggalPublikasi: String,
    @SerializedName("upvotes") val upvotes: Int = 0,
    @SerializedName("views") val views: Int = 0
)

/**
 * Representasi Request pengiriman upvotes oleh warga yang terverifikasi.
 */
data class UpvoteRequest(
    @SerializedName("nik_warga") val nikWarga: String,
    @SerializedName("berita_id") val beritaId: String
)
`
  },
  {
    name: 'BeritaRepository.kt',
    path: 'app/src/main/java/id/platform46/forandseek/data/repository/BeritaRepository.kt',
    language: 'kotlin',
    description: 'Repository Pattern sebagai penghubung single source of truth untuk fitur Berita.',
    code: `package id.platform46.forandseek.data.repository

import id.platform46.forandseek.data.remote.DesaApiService
import id.platform46.forandseek.data.model.BeritaResponse
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.flow
import javax.inject.Inject
import javax.inject.Singleton

@Singleton
class BeritaRepository @Inject constructor(
    private val apiService: DesaApiService
) {
    /**
     * Memperoleh daftar berita terhangat dibungkus dalam status Resource
     */
    fun getBeritaTerbaru(kategori: String? = null): Flow<Resource<List<BeritaResponse>>> = flow {
        emit(Resource.Loading())
        try {
            val response = apiService.getBerita(kategori)
            emit(Resource.Success(response))
        } catch (e: Exception) {
            emit(Resource.Error(e.localizedMessage ?: "Kesalahan mengambil data berita."))
        }
    }

    /**
     * Mengirimkan upvote ke server untuk berita tertentu
     */
    fun kirimUpvote(beritaId: String, nikWarga: String): Flow<Resource<Boolean>> = flow {
        emit(Resource.Loading())
        try {
            // Simulasi pendorongan interaksi ke API Retrofit
            // apiService.postUpvote(UpvoteRequest(nikWarga, beritaId))
            emit(Resource.Success(true))
        } catch (e: Exception) {
            emit(Resource.Error(e.localizedMessage ?: "Terjadi kesalahan koneksi"))
        }
    }
}
`
  },
  {
    name: 'BeritaViewModel.kt',
    path: 'app/src/main/java/id/platform46/forandseek/viewmodel/BeritaViewModel.kt',
    language: 'kotlin',
    description: 'ViewModel untuk memanajemen state reaktif (StateFlow) UI berita desa dengan coroutines.',
    code: `package id.platform46.forandseek.viewmodel

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import dagger.hilt.android.lifecycle.HiltViewModel
import id.platform46.forandseek.data.model.BeritaResponse
import id.platform46.forandseek.data.repository.BeritaRepository
import id.platform46.forandseek.data.repository.Resource
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.collectLatest
import kotlinx.coroutines.launch
import javax.inject.Inject

@HiltViewModel
class BeritaViewModel @Inject constructor(
    private val repository: BeritaRepository
) : ViewModel() {

    private val _beritaState = MutableStateFlow<UiState<List<BeritaResponse>>>(UiState.Idle)
    val beritaState: StateFlow<UiState<List<BeritaResponse>>> = _beritaState.asStateFlow()

    private val _upvoteState = MutableStateFlow<UiState<String>>(UiState.Idle)
    val upvoteState: StateFlow<UiState<String>> = _upvoteState.asStateFlow()

    private val _selectedKategori = MutableStateFlow<String?>(null)
    val selectedKategori: StateFlow<String?> = _selectedKategori.asStateFlow()

    init {
        muatBerita()
    }

    fun muatBerita(kategori: String? = null) {
        _selectedKategori.value = kategori
        viewModelScope.launch {
            repository.getBeritaTerbaru(kategori).collectLatest { res ->
                _beritaState.value = when (res) {
                    is Resource.Success -> UiState.Success(res.data)
                    is Resource.Error -> UiState.Error(res.message)
                    is Resource.Loading -> UiState.Loading
                }
            }
        }
    }

    fun upvoteBerita(beritaId: String, nikWarga: String) {
        viewModelScope.launch {
            repository.kirimUpvote(beritaId, nikWarga).collectLatest { res ->
                _upvoteState.value = when (res) {
                    is Resource.Success -> {
                        muatBerita(_selectedKategori.value) // Refresh list
                        UiState.Success("Berhasil menyukai kabar desa.")
                    }
                    is Resource.Error -> UiState.Error(res.message)
                    is Resource.Loading -> UiState.Loading
                }
            }
        }
    }

    fun resetUpvoteStatus() {
        _upvoteState.value = UiState.Idle
    }
}
`
  }
];
