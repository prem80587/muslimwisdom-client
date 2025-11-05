import { Button, Col, Container, Row, Card } from 'react-bootstrap';
import { Fragment } from 'react'

function Home() {

  return (
    <Fragment>
      <section className="sec main-sec position-relative">
        <div className="back-overlay position-absolute w-100 h-100 t-0 s-0"></div>
        <Container className="position-relative">
          <div className="content text-white py-4">
            <Row>
              <Col md={9}>
                <p>New Documentary</p>
                <h1>New Documentary Awakening Mind: Know Thyself</h1>
                <p>Awakening Mind travels the globe speaking to wisdom teachers, visionaries, and scientists from broad and diverse disciplines, philosophies, and traditions who point to this time as an epic juncture and an invitation to a higher evolution for humanity.</p>
                <div className="actions">
                  <Button className="me-2">Watch Now</Button>
                  <Button>Add to Playlist</Button>
                </div>
              </Col>
            </Row>
          </div>
        </Container>
      </section>

      <section className="sec videos-gallary">
        <Container>
          <Row>
            <Col md={3}>
              <Card style={{ width: '18rem' }}>
                <Card.Img variant="top" src="holder.js/100px180" />
                <Card.Body>
                  <Card.Title>Card Title</Card.Title>
                  <Card.Text>
                    Some quick example text to build on the card title and make up the
                    bulk of the card's content.
                  </Card.Text>
                  <Button variant="primary">Go somewhere</Button>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>
    </Fragment>
  )
}

export default Home;