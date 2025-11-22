import "./styles.css";
const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="social-media">
                    <h3>Follow Us</h3>
                    <ul>
                    <li><a href="https://www.facebook.com/p/Infinity-sports-club-100067240751678/"><i className="fa-brands fa-facebook"></i></a></li>
                    <li><a href="https://www.instagram.com/infinity.sports.club/?hl=en"><i className="fa-brands fa-instagram"></i></a></li>
                    </ul>
                </div>
                <div className="map">
                    <h3>Our Location</h3>
                    <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3692.13819568449!2d70.74497937474857!3d22.2727543438944!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3959cbc4f510ae13%3A0xb90e22782976c2ac!2sInfinity%20Sports%20Club%20-%20ISC!5e0!3m2!1sen!2sin!4v1739648367522!5m2!1sen!2sin" width="600" height="250" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="maps"></iframe>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; 2024 ISC | All Rights Reserved</p>
            </div>
        </footer>
    );
}
export default Footer;