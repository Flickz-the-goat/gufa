import type { ComponentType } from "react";
import styles from "./FolderVariants.module.css";

export const folderVariants = {
  mahamaya: {
    Artwork: Mahamaya,
    className: styles.mahamaya,
  },
  standalone: {
    Artwork: Standalone,
    className: styles.mahamaya,
  },
} satisfies Record<
  string,
  {
    Artwork: ComponentType;
    className: string;
  }
>;

function Mahamaya() {
  return (
    <>
      <img
        src="/collections/artwork/devi-light.png"
        alt=""
        className={styles.lightArtwork}
      />

      <img
        src="/collections/artwork/devi-astral.png"
        alt=""
        className={styles.astralArtwork}
      />
    </>
  );
}

function Standalone() {
  return (
    <>
      <img
        src="/collections/artwork/standalone-light.png"
        alt=""
        className={styles.lightArtwork}
      />

      <img
        src="/collections/artwork/standalone-astral.png"
        alt=""
        className={styles.astralArtwork}
      />
    </>
  );
}
export type FolderVariant = keyof typeof folderVariants;
