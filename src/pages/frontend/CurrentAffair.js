import { Container, Row, Col, Form, Button, Card } from 'react-bootstrap';
import image from '../../assets/images/pages/yoga.jpg'
import { Link } from 'react-router-dom';
import { useState } from 'react';

function CurrentAffair() {
  const [email, setEmail] = useState('')
  const imageList = require.context('../../assets/images/videos', true);

  return (
    <div id="CurrentAffair">
      <section className="main-sec py-5">
        <Container>
          <div className="content pb-4">
            <h2 className="primary-title">Current Affairs 2023</h2>
            <span>2 min read</span>
            <p>
              <span>By Natasha Gutshtein |</span>
              <span>July 5, 2022 |</span>
              <span>
                <Link to="/">Political | </Link>
                <Link to="/">Islamic | </Link>
                <Link to="/">Intenational</Link>
              </span>
            </p>
          </div>
          <Row className="g-0">
            <Col md={8}>
              <Link to="/">
                <div className="article-wrap position-relative">
                  <img className="w-100" src={image} alt="img" />
                  <div className="article-title position-absolute bottom-0 start-0 text-white p-3">
                    <h6>Subjects Able to Intentionally Heal in Lucid Dream, Study Finds</h6>
                  </div>
                </div>
              </Link>
            </Col>
            <Col md={4}>
              <Row>
                <Col sm={12}>
                  <Link to="/">
                    <div className="article-wrap position-relative">
                      <img className="w-100" src={image} alt="img" />
                      <div className="article-title position-absolute bottom-0 start-0 text-white p-3">
                        <h6>The Senate Is Unhappy With the Intelligence UFO Report, Demands More</h6>
                      </div>
                    </div>
                  </Link>
                </Col>
                <Col sm={12}>
                  <Link to="/">
                    <div className="article-wrap position-relative">
                      <img className="w-100" src={image} alt="img" />
                      <div className="article-title position-absolute bottom-0 start-0 text-white p-3">
                        <h6>The Senate Is Unhappy With the Intelligence UFO Report, Demands More</h6>
                      </div>
                    </div>
                  </Link>
                </Col>
              </Row>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="lead-gen py-5">
        <Container>
          <Row>
            <Col sm={6} className="mb-3">
              <h2 className="primary-title">Get notified about new current affairs instantly.</h2>
              <p className="secondary-title">Join our email list & we’ll send you free videos, articles, and exclusive offers.</p>
            </Col>
            <Col md={6} className="mx-auto">
              <div>
                <Form>
                  <Form.Group className="input-field mb-3">
                    <Form.Control type="email" name="email" className="custom-field" placeholder="Enter Your Email" value={email} onChange={(e) => { setEmail(e.target.value) }} />
                  </Form.Group>
                  <Form.Group className="form-btn">
                    <Button className="form-button">Yes, I want in!</Button>
                    <Form.Check type="checkbox" label="I would like to receive emails from Wisdom." />
                  </Form.Group>
                </Form>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="py-5">
        <Container>
          <Row>
            <Col lg={3} md={6} className="mb-4">
              <Card className="mx-auto customize-card h-100 shadow border-0">
                <Card.Img variant="top" src={imageList('./img-4.jpg')} />
                <Card.Body>
                  <Link className="link-title" to="/">New Legislation Could Open Floodgates of Government UFO Reports</Link>
                </Card.Body>
              </Card>
            </Col>

            <Col lg={3} md={6} className="mb-4">
              <Card className="mx-auto customize-card h-100 shadow border-0">
                <Card.Img variant="top" src={imageList('./img-5.jpg')} />
                <Card.Body>
                  <Link className="link-title" to="/">New Legislation Could Open Floodgates of Government UFO Reports</Link>
                </Card.Body>
              </Card>
            </Col>

            <Col lg={3} md={6} className="mb-4">
              <Card className="mx-auto customize-card h-100 shadow border-0">
                <Card.Img variant="top" src={imageList('./img-6.jpg')} />
                <Card.Body>
                  <Link className="link-title" to="/">New Legislation Could Open Floodgates of Government UFO Reports</Link>
                </Card.Body>
              </Card>
            </Col>

            <Col lg={3} md={6} className="mb-4">
              <Card className="mx-auto customize-card h-100 shadow border-0">
                <Card.Img variant="top" src={imageList('./img-2.jpg')} />
                <Card.Body>
                  <Link className="link-title" to="/">New Legislation Could Open Floodgates of Government UFO Reports</Link>
                </Card.Body>
              </Card>
            </Col>

            <Col lg={3} md={6} className="mb-4">
              <Card className="mx-auto customize-card h-100 shadow border-0">
                <Card.Img variant="top" src={imageList('./img-3.jpg')} />
                <Card.Body>
                  <Link className="link-title" to="/">New Legislation Could Open Floodgates of Government UFO Reports</Link>
                </Card.Body>
              </Card>
            </Col>

            <Col lg={3} md={6} className="mb-4">
              <Card className="mx-auto customize-card h-100 shadow border-0">
                <Card.Img variant="top" src={imageList('./img-1.jpg')} />
                <Card.Body>
                  <Link className="link-title" to="/">New Legislation Could Open Floodgates of Government UFO Reports</Link>
                </Card.Body>
              </Card>
            </Col>

            <Col lg={3} md={6} className="mb-4">
              <Card className="mx-auto customize-card h-100 shadow border-0">
                <Card.Img variant="top" src={imageList('./img-5.jpg')} />
                <Card.Body>
                  <Link className="link-title" to="/">New Legislation Could Open Floodgates of Government UFO Reports</Link>
                </Card.Body>
              </Card>
            </Col>

            <Col lg={3} md={6} className="mb-4">
              <Card className="mx-auto customize-card h-100 shadow border-0">
                <Card.Img variant="top" src={imageList('./img-2.jpg')} />
                <Card.Body>
                  <Link className="link-title" to="/">New Legislation Could Open Floodgates of Government UFO Reports</Link>
                </Card.Body>
              </Card>
            </Col>

            <Col lg={3} md={6} className="mb-4">
              <Card className="mx-auto customize-card h-100 shadow border-0">
                <Card.Img variant="top" src={imageList('./img-4.jpg')} />
                <Card.Body>
                  <Link className="link-title" to="/">New Legislation Could Open Floodgates of Government UFO Reports</Link>
                </Card.Body>
              </Card>
            </Col>

            <Col lg={3} md={6} className="mb-4">
              <Card className="mx-auto customize-card h-100 shadow border-0">
                <Card.Img variant="top" src={imageList('./img-1.jpg')} />
                <Card.Body>
                  <Link className="link-title" to="/">New Legislation Could Open Floodgates of Government UFO Reports</Link>
                </Card.Body>
              </Card>
            </Col>

            <Col lg={3} md={6} className="mb-4">
              <Card className="mx-auto customize-card h-100 shadow border-0">
                <Card.Img variant="top" src={imageList('./img-3.jpg')} />
                <Card.Body>
                  <Link className="link-title" to="/">New Legislation Could Open Floodgates of Government UFO Reports</Link>
                </Card.Body>
              </Card>
            </Col>

            <Col lg={3} md={6} className="mb-4">
              <Card className="mx-auto customize-card h-100 shadow border-0">
                <Card.Img variant="top" src={imageList('./img-6.jpg')} />
                <Card.Body>
                  <Link className="link-title" to="/">New Legislation Could Open Floodgates of Government UFO Reports</Link>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          <div className="text-center">
            <Link className="text-dark-emphasis fs-4 text-decoration-underline" to="/">View All Articles</Link>
          </div>
        </Container>
      </section>
    </div>
  )
}

export default CurrentAffair;