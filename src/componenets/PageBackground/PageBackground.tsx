import "./PageBackground.scss"

type props = {
    page: "homepage" | "packs" | "shop" | "collection",
}

const PageBackground = (props: props) => {
    return (
        <div className={"PageBackground page-" + props.page}></div>
    )
}

export default PageBackground