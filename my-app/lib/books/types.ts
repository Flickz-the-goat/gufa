export interface Book {
  id: number;
  name: string;
}

export interface BookPage {
  id: number;
  book_id: number;
  page_number: number;
}

export interface Translation {
  id: number;
  text_id: number;
  translation: string;
}

export interface TextEntry {
  id: number;
  page_id: number;
  type: "title" | "speaker" | "text";
  text: string;
  translation: Translation | null;
}

export interface PageContent {
  page_id: number;
  book_id: number;
  page_number: number;
  content: TextEntry[];
}
