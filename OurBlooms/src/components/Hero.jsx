/*Hero*/
import desktop_hero from "../assets/Hero/desktop_img.png"
import tablet_hero from "../assets/Hero/tablet_img.png"
import mobile_hero from "../assets/Hero/mobile_img.png"

import desktop_logo from "../assets/Logo/desktop_logo.png"
import tablet_logo from "../assets/Logo/tablet_logo.png"
import mobile_logo from "../assets/Logo/mobile_logo.png"

function Hero() {

    return(
        <div>
            <picture>
                <source media="(min-width: 1200px)" srcSet={desktop_logo} />
                <source media="(min-width: 800px)" srcSet={tablet_logo} />
                <img src={mobile_logo} />
            </picture>
            <picture>
                <source media="(min-width: 1200px)" srcSet={desktop_hero} />
                <source media="(min-width: 800px)" srcSet={tablet_hero} />
                <img src={mobile_hero} />
            </picture>
        </div>
    );
}

export default Hero;