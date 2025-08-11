import { Link } from "react-router-dom";
const Logo = () =>{
    const styles = {
        basicStyles: {
            minHeight: '100px',
            background: 'white',
            textAlign: 'center',
            marginTop: '40px'
        },
        image: {
            height: '100px'
        }
    };
    return(<>
        <div className="container-fluid my-2 pt-3" style={styles.basicStyles}>
            <div className="row" style={styles.basicStyles}>
                <div className="col">
                    <Link to="/"><img src="/images/logo4.png" alt="" style={styles.image} /></Link>
                </div>
            </div>
        </div>
    </>)
}

export default Logo;