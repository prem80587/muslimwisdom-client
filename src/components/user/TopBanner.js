import PlayArrowOutlinedIcon from '@mui/icons-material/PlayArrowOutlined';
import { Col, Container, Row, Button, Stack } from "react-bootstrap";
import defaultbanner from "../../assets/images/pages/london.jpg"
import { Fragment } from "react";

function TopBanner(data) {

  return (
    <div id="TopBanner">
      <section className="main-sec position-relative py-3">
        <div className="position-absolute top-0 bottom-0 w-100 h-100 cover-image cover-overlay">
          <img src={defaultbanner} alt="cover-img" />
        </div>
        <Container className="position-relative z-1">
          <div className="content text-white">
            <Row>
              <Col md={7}>
                <Fragment>
                  <h1 className="lead-title">Main Title Text</h1>
                  <div className="addition-details mb-3">
                    <Stack direction="horizontal" gap={4}>
                      <span>Episode</span>
                      <span>Duration</span>
                    </Stack>
                  </div>
                  <p className="lead-para"><span className="f-letter">Foundations of Inner Peace Sid McNairyVinyasaEpisode 121 mins Foundations is the first class in the series that covers all the basic poses. This sequence begins with a swift-paced vinyasa to warm you up, followed by basic standing postures and twists to challenge and strengthen your balance and breath.</span></p>
                  <div>
                    <Button className="text-uppercase primary-btn ps-2 pe-3">
                      <PlayArrowOutlinedIcon className="fs-3 me-2" />Watch now
                    </Button>
                  </div>
                </Fragment>
              </Col>
            </Row>
          </div>
        </Container>
      </section>

    </div>
  )
}

export default TopBanner;