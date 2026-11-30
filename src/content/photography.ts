
import {
  heroPhotos,
  archivePhotos,
  type Photo,
} from "./portfolio";

import { sanityFetch } from "../lib/sanity/client";
import {
  DOCUMENT_IDS,
  sanityConfig,
} from "../lib/sanity/config";

import {
  PHOTOGRAPHY_QUERY,
  DOCUMENTS_QUERY,
} from "../lib/sanity/queries";

type SanityPhoto = {
  _key: string;
  alt?: string;
  url: string;
};

type PhotographyDocument = {
  _id: string;
  _type: string;
  _rev: string;
  _updatedAt: string;
  hero: SanityPhoto[];
  archive: SanityPhoto[];
};

export async function getPhotography() {
  try {
    const document =
      await sanityFetch<PhotographyDocument | null>(
        PHOTOGRAPHY_QUERY,
        {
          id: DOCUMENT_IDS.photography,
        }
      );

    if (!document) {
      console.warn("[Sanity] Documento no encontrado");
      console.log("[Sanity] Configuración:", sanityConfig);

      const documents = await sanityFetch<unknown[]>(
        DOCUMENTS_QUERY
      );

      console.log(
        "[Sanity] Documentos disponibles:",
        documents
      );

      throw new Error(
        `No existe el documento publicado: ${DOCUMENT_IDS.photography}`
      );
    }

    const mapPhotos = (
      items: SanityPhoto[],
      offset: number
    ): Photo[] =>
      items.map((photo, index) => ({
        id: offset + index,
        src: photo.url,
        alt: photo.alt || "Fotografía de Asenet Monte",
      }));

    const photography = {
      hero: mapPhotos(document.hero, 1),
      archive: mapPhotos(document.archive, 101),
    };

    console.log("[Sanity] Conexión exitosa", {
      documentId: document._id,
      updatedAt: document._updatedAt,
      hero: photography.hero.length,
      archive: photography.archive.length,
    });

    return photography;

  } catch (error) {
    console.error("[Sanity] Error:", error);
    console.warn("[Sanity] Utilizando fotografías locales");

    return {
      hero: heroPhotos,
      archive: archivePhotos,
    };
  }
}
