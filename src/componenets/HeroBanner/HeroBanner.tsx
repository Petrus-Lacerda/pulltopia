import { Link } from "react-router"
import { useAppSelector } from "../../store/hooks"
import "./HeroBanner.scss"
import BackgroundImage from "../BackgroundImage/BackgroundImage"

const HeroBanner = () => {
    return (
        <section className="HeroBanner">
            <BackgroundImage type="image" page="homepage" name="banner-background" />
            <h1>Pulltopia</h1>
            {useAppSelector(state => state.onboarding.hasVisited) ?
                <p>Your collection is waiting.</p>
                :
                <p>Welcome to Pulltopia<br />Open packs. Build your collection.</p>
            }
            {useAppSelector(state => state.onboarding.hasVisited) ?
                <div>
                    <Link to={"/packs"}>Open packs →</Link>
                    <Link to={"/shop"}>Visit shop →</Link>
                </div>
                :
                <div>
                    <Link to={"/shop"}>Visit shop →</Link>
                </div>
            }
        </section >
    )
}

export default HeroBanner