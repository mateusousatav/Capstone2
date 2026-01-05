import styles from "../styles/Navbar.module.css"

function Navbar() {

    return(
        <div>
            <nav>
            <p className='display'>Our Mission</p>
            <ul className='caption1'>
                <li>GALLERY</li>
                <li>ABOUT</li>
                <li>CONTACT</li>
            </ul>
            </nav>
            <hr className='divider'></hr>
        </div>
    );
}

export default Navbar;