import Image from "next/image";
// To use a photo, put it in app/ and import it here instead.
import photo from "@/app/icon.svg";

/** Always sits next to the name, so the alt text is empty. */
export function Avatar() {
  return <Image className="avatar" src={photo} alt="" sizes="80px" loading="eager" />;
}
