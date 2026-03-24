import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'

const Footer = () => {
  const styles = {
    footer: {
      backgroundColor: '#222',
      color: '#fff',
      padding: '40px 0',
      marginTop: '50px'
    },
    heading: {
      marginBottom: '15px'
    },
    input: {
      marginBottom: '10px'
    },
    link: {
      color: '#bbb',
      textDecoration: 'none',
      display: 'block',
      marginBottom: '5px'
    }
  }

  return (
    <footer style={styles.footer}>
      <div className="container">
        <div className="row">
         
          {/* About Us */}
          <div className="col-md-4">
            <h5 style={styles.heading}>About Us</h5>
            <p>
              Step into a curated fashion closet where style meets soul. Rows of velvet hangers hold timeless silhouettes, while shelves display artisanal leather and shimmering silk. It is a personal sanctuary built for endless creative expression.
            </p>
          </div>

          {/* Contact Form */}
          <div className="col-md-4">
            <h5 style={styles.heading}>Contact Us</h5>
            <form>
              <input
                type="email"
                className="form-control"
                placeholder="Enter email"
                style={styles.input}
              />
              <textarea
                className="form-control"
                rows="3"
                placeholder="Your message"
                style={styles.input}
              ></textarea>
              <button className="btn btn-danger w-100">
                Send
              </button>
            </form>
          </div>

          {/* Social Media */}
          <div className="col-md-4">
            <h5 style={styles.heading}>Follow Us</h5>
           <a href="https://www.facebook.com">
            <img src="images/fb.png" alt="facebook" /> </a> <br />
            <a href="https://www.instagram.com">
            <img src="images/x.png" alt="x" /> </a> <br />
           <a href="https://www.twitter.com">
            <img src="images/in.png" alt="instagram" /> </a> <br />
          </div>

        </div>

        <hr style={{ borderColor: '#444' }} />

        <p className="text-center mb-0">
          © {new Date().getFullYear()} Tabbie fashion closet. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer;