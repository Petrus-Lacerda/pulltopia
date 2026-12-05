import "./CollectionPreview.scss"

const CollectionPreview = () => {
    return (
        <div className="CollectionPreview">
            <div className="preview cards-collected">
                <p className="title">Cards</p>
                <p className="value">10 / 25</p>
            </div>
            <div className="preview sets-completed">
                <p className="title">Sets</p>
                <p className="value">2 / 5</p>
            </div>
            <div className="preview cards-total-value">
                <p className="title">Total Value</p>
                <p className="value">$100.00</p>
            </div>
        </div>
    )
}

export default CollectionPreview