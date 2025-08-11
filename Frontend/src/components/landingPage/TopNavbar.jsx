import {FaEnvelope ,FaLinkedinIn, FaInstagram, FaGithub, FaTwitter} from 'react-icons/fa';

const TopNavbar = () =>{
    const styles = {
        basicStyles: {
            backgroundColor: 'var(--primaryBg)',
            color: 'var(--white)',
            minHeight: '30px'
        },
        basicStylesRow: {
            backgroundColor: 'var(--primaryBg)',
            color: 'var(--white)',
            minHeight: '30px',
            width: "100%"
        },
        icons: {
            border: '1px solid white',
            padding: '1px',
            borderRadius: '50%',
            fontSize: '20px',
            boxSizing: "borderBox",
            margin: '2px',
            color: 'white'
        }
    }
    return(<>
        <div className="container-fluid fixed-top" style={styles.basicStyles}>
            <div className="row p-3" style={styles.basicStylesRow}>
                <div className="col-md-8 col-sm-9 text-center">
                    <a href="mailto:akashrautelacms@gmail.com" style={{color:'var(--white)', textDecoration: 'none'}} > <FaEnvelope style={styles.icons} /> akashrautela@gmail.com</a>
                </div>
                <div className="col-md-4 col-sm-3 text-left">
                    <a href="https://www.linkedin.com/in/akash-singh-rautela-7530b328b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app">
                    <FaLinkedinIn style={styles.icons} />
                    </a>
                    <a href="https://github.com/akash-rautela">
                    <FaGithub style={styles.icons} />
                    </a>
                    <a href="">
                    <FaTwitter style={styles.icons} />
                    </a>
                    <a href="https://www.instagram.com/akashrautela_29?igsh=YWkwMHZxbm95ZGN3">
                    <FaInstagram style={styles.icons} />
                    </a>
                </div>
            </div>
        </div>
    </>)
}

export default TopNavbar;