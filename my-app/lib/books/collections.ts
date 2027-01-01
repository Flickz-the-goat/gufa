import type { FolderVariant } from "@/components/puranas/FolderVariants";
export type { FolderVariant } from "@/components/puranas/FolderVariants";

export interface Collection {
  id: string;
  name: string;
  variant: FolderVariant;
}

export const deviBhagvatam: Collection = {
  id: "devibhagvatam",
  name: "Devi Bhagvatam",
  variant: "mahamaya",
};

export const standAlones: Collection = {
  id: "standalones",
  name: "Standalones",
  variant: "standalone",
};

export const collections: Collection[] = [deviBhagvatam, standAlones];
