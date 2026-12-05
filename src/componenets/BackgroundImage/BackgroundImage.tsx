import { getAssets } from "../../shared/functions"

type assetParams = {
    type: "icon" | "image",
    page: string;
    section?: string
    name: string
}

const BackgroundImage = (asset: assetParams) => {
    const src = getAssets(asset)

    if (src === null) {
        return null
    }

    return <img className="background-image" src={src} />
}

export default BackgroundImage