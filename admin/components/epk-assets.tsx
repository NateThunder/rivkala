import Image from "next/image";
import type { Dispatch, FormEventHandler, SetStateAction } from "react";
import type { EpkPdfContent, EpkPhotoSlot } from "@/backend/types/admin";
import { UploadButton } from "./controls";
import styles from "@/admin/styles/admin.module.css";

export type EpkAssets = {
  pdf: EpkPdfContent;
  photos: EpkPhotoSlot[];
};

type Props = {
  epk: EpkAssets;
  setEpk: Dispatch<SetStateAction<EpkAssets>>;
  saveEpk: FormEventHandler<HTMLFormElement>;
};

export function EpkAssetsForm({ epk, setEpk, saveEpk }: Props) {
  return (
    <form className={styles.longForm} onSubmit={saveEpk}>
      <div className={styles.sectionHeader}>
        <div>
          <p className={styles.eyebrow}>Downloads</p>
          <h2>EPK assets</h2>
          <p className={styles.sectionIntro}>Update the downloadable PDF and press photo set.</p>
        </div>
        <button className={styles.primaryButton} type="submit">
          Save EPK assets
        </button>
      </div>
      <div className={styles.inlineFields}>
        <label>
          EPK PDF path
          <input
            value={epk.pdf.href}
            onChange={(event) =>
              setEpk((value) => ({
                ...value,
                pdf: { ...value.pdf, href: event.target.value },
              }))
            }
          />
        </label>
        <label>
          Download filename
          <input
            value={epk.pdf.downloadName}
            onChange={(event) =>
              setEpk((value) => ({
                ...value,
                pdf: { ...value.pdf, downloadName: event.target.value },
              }))
            }
          />
        </label>
      </div>
      <UploadButton
        bucket="epk-pdf"
        label="Upload EPK PDF"
        onUploaded={(asset) =>
          setEpk((value) => ({
            ...value,
            pdf: { href: asset.public_path, downloadName: asset.original_name },
          }))
        }
      />

      <div className={styles.photoSlotGrid}>
        {epk.photos.map((photo, index) => (
          <fieldset className={styles.photoSlot} key={photo.slot}>
            <legend>Photo {photo.slot}</legend>
            <div className={styles.previewImage}>
              <Image alt="" fill src={photo.src} sizes="18rem" unoptimized />
            </div>
            <UploadButton
              bucket="epk-photos"
              label="Upload photo"
              onUploaded={(asset) =>
                setEpk((value) => ({
                  ...value,
                  photos: value.photos.map((item, itemIndex) =>
                    itemIndex === index
                      ? {
                          ...item,
                          src: asset.public_path,
                          download_name: asset.original_name,
                        }
                      : item
                  ),
                }))
              }
            />
            <label>
              Image path
              <input
                value={photo.src}
                onChange={(event) =>
                  setEpk((value) => ({
                    ...value,
                    photos: value.photos.map((item, itemIndex) =>
                      itemIndex === index ? { ...item, src: event.target.value } : item
                    ),
                  }))
                }
              />
            </label>
            <label>
              Alt text
              <input
                value={photo.alt}
                onChange={(event) =>
                  setEpk((value) => ({
                    ...value,
                    photos: value.photos.map((item, itemIndex) =>
                      itemIndex === index ? { ...item, alt: event.target.value } : item
                    ),
                  }))
                }
              />
            </label>
            <label>
              Label
              <input
                value={photo.label}
                onChange={(event) =>
                  setEpk((value) => ({
                    ...value,
                    photos: value.photos.map((item, itemIndex) =>
                      itemIndex === index ? { ...item, label: event.target.value } : item
                    ),
                  }))
                }
              />
            </label>
            <label>
              Credit
              <input
                value={photo.credit}
                onChange={(event) =>
                  setEpk((value) => ({
                    ...value,
                    photos: value.photos.map((item, itemIndex) =>
                      itemIndex === index ? { ...item, credit: event.target.value } : item
                    ),
                  }))
                }
              />
            </label>
            <label>
              Download filename
              <input
                value={photo.download_name}
                onChange={(event) =>
                  setEpk((value) => ({
                    ...value,
                    photos: value.photos.map((item, itemIndex) =>
                      itemIndex === index
                        ? { ...item, download_name: event.target.value }
                        : item
                    ),
                  }))
                }
              />
            </label>
          </fieldset>
        ))}
      </div>
    </form>
  );
}
