/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface DBTable {
  name: string;
  description: string;
  columns: {
    name: string;
    type: string;
    constraints?: string;
    description: string;
  }[];
}

export interface RESTEndpoint {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  path: string;
  description: string;
  complianceRule: string; // which law/regulation enforces this
  requestHeader?: string;
  requestBody?: string;
  responseBody: string;
}

export interface CodeFile {
  name: string;
  path: string;
  language: 'kotlin' | 'xml' | 'json';
  code: string;
  description: string;
}

export interface VillageNews {
  id: string;
  title: string;
  category: 'Pengumuman' | 'Kegiatan' | 'Kesehatan' | 'Ekonomi';
  summary: string;
  content: string;
  date: string;
  author: string;
  views: number;
}

export interface VillageSurat {
  id: string;
  nik: string;
  name: string;
  type: string;
  purpose: string;
  submittedAt: string;
  status: 'Diajukan' | 'Verifikasi Dokumen' | 'Diproses' | 'Siap Diambil';
  noSurat?: string;
}

export interface VillageAduan {
  id: string;
  title: string;
  category: 'Kesehatan' | 'Infrastruktur' | 'Keamanan' | 'Sosial' | 'Lainnya';
  description: string;
  reporter: string;
  date: string;
  status: 'Diajukan' | 'Diproses' | 'Selesai';
  authorNIK: string;
  upvotes: number;
  officialResponse?: string;
}

export interface APBDesBudget {
  category: string;
  allocated: number;
  realized: number;
  percentage: number;
  type: 'Infrastruktur' | 'Pemberdayaan' | 'Kesehatan' | 'Pemerintahan';
}
