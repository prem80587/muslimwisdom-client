import defaultBanner from '../../assets/images/pages/default-banner.jpg';
import { Col, Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import { Fragment } from "react";

function WriteFor() {
  return (
    <Fragment>
      <section className="main-sec position-relative">
        <div className="position-absolute top-0 bottom-0 w-100 h-100 video-cover-image cover-overlay">
          <img src={defaultBanner} alt="banner-img" className="object-fit-cover w-100 h-100" />
        </div>
        <Container className="position-relative z-1 text-white h-100">
          <Col md={8}>
            <h1 className="lead-title py-4">Write For Us</h1>
            <h4><Link className="border-btn" to="mailto:info@muslimwisdom.net">info@muslimwisdom.net</Link></h4>
          </Col>
        </Container>
      </section>

      <section>
        <Container>
          <div className="py-5">
            <Col lg={8} md={9}>
              <p>At Muslimwisdom, we are not only a repository of Islamic knowledge but also a platform for thoughtful discourse. If you possess articles rich in Islamic insights, or if you have constructive critiques of our content, we warmly invite you to contribute to our collective wisdom.</p>
            </Col>

            <Col lg={8} md={9} className="py-4">
              <p>Share your writings and reviews with us at <Link to="mailto:info@muslimwisdom.net">info@muslimwisdom.net</Link>. Our editorial team will review your submissions for their depth, authenticity, and alignment with our values. We are open to publishing critiques that are relevant and substantive, acknowledging the writer's perspective.</p>
            </Col>

            <Col lg={8} md={9}>
              <p>Join us in our pursuit of knowledge and truth—your contributions could serve to enlighten and inspire our community.</p>
            </Col>
          </div>
        </Container>
      </section>
    </Fragment>
  )
}

export default WriteFor;