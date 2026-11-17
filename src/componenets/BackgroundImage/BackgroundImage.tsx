import { getAssets } from "../../shared/functions"

type imageParams = {
    type: "icon" | "image",
    page: string;
    section?: string
    name: string
}

const BackgroundImage = (image: imageParams) => {
    const src = getAssets(image)

    if (src === null) {
        return null
    }

    return <img src={src} />
}

export default BackgroundImage