import { Fragment } from "react";
import { Skeleton } from "@mui/material";
import { Row, Card, Col, Container, Stack } from "react-bootstrap";

function VideoSkeleton() {
  return (
    <Card className="mx-auto customize-card h-100 shadow border-0">
      <Skeleton animation="wave" variant="rounded" style={{ height: "150px", width: "100%" }} />
      <Card.Body>
        <div className="top-tile">
          <Skeleton variant="text" sx={{ fontSize: "2rem" }} />
          <Skeleton variant="text" sx={{ fontSize: "1rem" }} />
        </div>
      </Card.Body>
    </Card>
  )
}

function BannerSkeleton() {
  return (
    <Fragment>
      <div className="position-absolute top-0 bottom-0 w-100 h-100 video-cover-image">
        <Skeleton animation="wave" variant="rounded" style={{ height: "100%", width: "100%" }} />
      </div>
      <Container className="h-100">
        <Stack gap={4} className="h-100">
          <div>
            <Skeleton animation="wave" variant="rounded" style={{ height: "40px", width: "600px" }} />
          </div>
          <div className="col">
            <p className="lead-para">
              <Skeleton className="col-11" variant="text" style={{ fontSize: "28px" }} />
              <Skeleton className="col-11" variant="text" style={{ fontSize: "28px" }} />
              <Skeleton className="col-8" variant="text" style={{ fontSize: "28px" }} />
            </p>
          </div>
          <div>
            <Skeleton animation="wave" variant="rounded" style={{ height: "50px", width: "220px" }} />
          </div>
        </Stack>
        <div>
        </div>
      </Container>
    </Fragment>
  )
}

function TopicSkeleton() {
  return (
    <Fragment>
      <Row>
        <Col sm={11} className="topic-category">
          <h2 className="primary-title w-75"><Skeleton variant="text" /></h2>
          <Row className="mb-4">
            <Col md={4} className="mb-3"><Skeleton variant="text" /></Col>
            <Col md={4} className="mb-3"><Skeleton variant="text" /></Col>
            <Col md={4} className="mb-3"><Skeleton variant="text" /></Col>
            <Col md={4} className="mb-3"><Skeleton variant="text" /></Col>
            <Col md={4} className="mb-3"><Skeleton variant="text" /></Col>
          </Row>
        </Col>
      </Row>
    </Fragment>
  )
}

export { BannerSkeleton, VideoSkeleton, TopicSkeleton };