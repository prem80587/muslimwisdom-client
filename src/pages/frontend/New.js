import { Fragment, useEffect, useState } from 'react';
import { Card, Container, Row, Col } from 'react-bootstrap';
import { Link, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Skeleton } from '@mui/material';
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";


function New() {
  const imageList = require.context('../../assets/images/videos', true);
  const slider = [1, 2, 3, 4, 5, 6]

  const location = useLocation()
  const slug = location.pathname.slice(1)
  const pageData = useSelector(state => state.PageSlice).find(item => item.slug === slug)
  const [bannerImg, setBannerImg] = useState('')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    setBannerImg(pageData.image)
  }, [])

  return (
    <div id="New">
      <section className="main-sec position-relative py-5">
        <div className={`position-absolute top-0 bottom-0 w-100 h-100 cover-image ${isLoading && "cover-overlay"}`}>
          {isLoading && bannerImg !== '' ?
            <img src={bannerImg} alt="cover-img" /> :
            <Skeleton animation="wave" variant="rectangular" style={{ height: "100%" }} />
          }
        </div>
        <Container className="position-relative z-1 pt-5">
          <div className="content text-white">
            <Row>
              <Col md={7}>
                {isLoading ?
                  <Fragment>
                    <h1 className="lead-title">{pageData?.name}</h1>
                    <p className="lead-para">{pageData?.subtitle}</p>
                    <div>
                      <Link className="primary-btn" to="/signup">Sign Up to Start Watching</Link>
                    </div>
                  </Fragment> :
                  <Fragment>
                    <h1 className="lead-title"><Skeleton variant="text" /></h1>
                    <p className="lead-para"><Skeleton variant="text" /></p>
                    <div>
                      <Skeleton animation="wave" variant="rounded" style={{ height: "40px", width: "220px" }} />
                    </div>
                  </Fragment>
                }
              </Col>
            </Row>
          </div>
        </Container>
      </section>

      <section className="sec topics-wrapper py-5">
        <Container>
          <Row>
            <Col sm={12} className="topic-category mb-4">
              <h2 className="secondary-title">Series</h2>
              <div>
                <Carousel
                  additionalTransfrom={0}
                  arrows
                  autoPlaySpeed={3000}
                  centerMode={false}
                  className="py-2"
                  containerClass="container"
                  dotListClass=""
                  draggable
                  focusOnSelect={false}
                  infinite={true}
                  itemClass=""
                  keyBoardControl
                  minimumTouchDrag={80}
                  pauseOnHover
                  renderArrowsWhenDisabled={false}
                  renderButtonGroupOutside={false}
                  renderDotsOutside={false}
                  responsive={{
                    desktop: {
                      breakpoint: {
                        max: 3000,
                        min: 1024
                      },
                      items: 5,
                      partialVisibilityGutter: 40
                    },
                    mobile: {
                      breakpoint: {
                        max: 464,
                        min: 0
                      },
                      items: 1,
                      partialVisibilityGutter: 30
                    },
                    tablet: {
                      breakpoint: {
                        max: 1024,
                        min: 464
                      },
                      items: 2,
                      partialVisibilityGutter: 30
                    }
                  }}
                  rewind={false}
                  rewindWithAnimation={false}
                  rtl={false}
                  shouldResetAutoplay
                  showDots={false}
                  sliderClass="border"
                  slidesToSlide={1}
                  swipeable
                >
                  {slider && slider.map((item, index) => (
                    <div className="p-2">
                      <Card className="mx-auto customize-card h-100 shadow-sm border-0">
                        <Card.Img variant="top" src={imageList(`./img-${index + 1}.jpg`)} />
                        <Card.Body>
                          <Link className="link-title" to="/">Series</Link>
                          <div className="bottom-tile">
                            <Link>John Doe | 10 Episodes</Link>
                          </div>
                        </Card.Body>
                      </Card>
                    </div>
                  ))
                  }

                </Carousel>

              </div>
            </Col>

            <Col sm={12} className="topic-category mb-4">
              <h2 className="secondary-title">Docs & Films</h2>
              <div>
                <Carousel
                  additionalTransfrom={0}
                  arrows
                  autoPlaySpeed={3000}
                  centerMode={false}
                  className="py-2"
                  containerClass="container"
                  dotListClass=""
                  draggable
                  focusOnSelect={false}
                  infinite={true}
                  itemClass=""
                  keyBoardControl
                  minimumTouchDrag={80}
                  pauseOnHover
                  renderArrowsWhenDisabled={false}
                  renderButtonGroupOutside={false}
                  renderDotsOutside={false}
                  responsive={{
                    desktop: {
                      breakpoint: {
                        max: 3000,
                        min: 1024
                      },
                      items: 5,
                      partialVisibilityGutter: 40
                    },
                    mobile: {
                      breakpoint: {
                        max: 464,
                        min: 0
                      },
                      items: 1,
                      partialVisibilityGutter: 30
                    },
                    tablet: {
                      breakpoint: {
                        max: 1024,
                        min: 464
                      },
                      items: 2,
                      partialVisibilityGutter: 30
                    }
                  }}
                  rewind={false}
                  rewindWithAnimation={false}
                  rtl={false}
                  shouldResetAutoplay
                  showDots={false}
                  sliderClass="border"
                  slidesToSlide={1}
                  swipeable
                >
                  {slider && slider.map((item, index) => (
                    <div className="p-2">
                      <Card className="mx-auto customize-card h-100 shadow-sm border-0">
                        <Card.Img variant="top" src={imageList(`./img-${index + 1}.jpg`)} />
                        <Card.Body>
                          <Link className="link-title" to="/">New Video</Link>
                          <div className="bottom-tile">
                            <Link>John Doe | 1 hr 30 mins</Link>
                          </div>
                        </Card.Body>
                      </Card>
                    </div>
                  ))
                  }

                </Carousel>

              </div>
            </Col>

            <Col sm={12} className="topic-category mb-4">
              <h2 className="secondary-title">Articles</h2>
              <div>
                <Carousel
                  additionalTransfrom={0}
                  arrows
                  autoPlaySpeed={3000}
                  centerMode={false}
                  className="py-2"
                  containerClass="container"
                  dotListClass=""
                  draggable
                  focusOnSelect={false}
                  infinite={true}
                  itemClass=""
                  keyBoardControl
                  minimumTouchDrag={80}
                  pauseOnHover
                  renderArrowsWhenDisabled={false}
                  renderButtonGroupOutside={false}
                  renderDotsOutside={false}
                  responsive={{
                    desktop: {
                      breakpoint: {
                        max: 3000,
                        min: 1024
                      },
                      items: 5,
                      partialVisibilityGutter: 40
                    },
                    mobile: {
                      breakpoint: {
                        max: 464,
                        min: 0
                      },
                      items: 1,
                      partialVisibilityGutter: 30
                    },
                    tablet: {
                      breakpoint: {
                        max: 1024,
                        min: 464
                      },
                      items: 2,
                      partialVisibilityGutter: 30
                    }
                  }}
                  rewind={false}
                  rewindWithAnimation={false}
                  rtl={false}
                  shouldResetAutoplay
                  showDots={false}
                  sliderClass="border"
                  slidesToSlide={1}
                  swipeable
                >
                  {slider && slider.map((item, index) => (
                    <div className="p-2">
                      <Card className="mx-auto customize-card h-100 shadow-sm border-0">
                        <Card.Img variant="top" src={imageList(`./img-${index + 1}.jpg`)} />
                        <Card.Body>
                          <Link className="link-title" to="/">{`Artcle-${index + 1}`}</Link>
                          <div className="bottom-tile">
                            <Link>John Doe | 1 hr 30 mins</Link>
                          </div>
                        </Card.Body>
                      </Card>
                    </div>
                  ))
                  }

                </Carousel>

              </div>
            </Col>

            <Col sm={12} className="topic-category mb-4">
              <h2 className="secondary-title">Quaran</h2>
              <div>
                <Carousel
                  additionalTransfrom={0}
                  arrows
                  autoPlaySpeed={3000}
                  centerMode={false}
                  className="py-2"
                  containerClass="container"
                  dotListClass=""
                  draggable
                  focusOnSelect={false}
                  infinite={true}
                  itemClass=""
                  keyBoardControl
                  minimumTouchDrag={80}
                  pauseOnHover
                  renderArrowsWhenDisabled={false}
                  renderButtonGroupOutside={false}
                  renderDotsOutside={false}
                  responsive={{
                    desktop: {
                      breakpoint: {
                        max: 3000,
                        min: 1024
                      },
                      items: 5,
                      partialVisibilityGutter: 40
                    },
                    mobile: {
                      breakpoint: {
                        max: 464,
                        min: 0
                      },
                      items: 1,
                      partialVisibilityGutter: 30
                    },
                    tablet: {
                      breakpoint: {
                        max: 1024,
                        min: 464
                      },
                      items: 2,
                      partialVisibilityGutter: 30
                    }
                  }}
                  rewind={false}
                  rewindWithAnimation={false}
                  rtl={false}
                  shouldResetAutoplay
                  showDots={false}
                  sliderClass="border"
                  slidesToSlide={1}
                  swipeable
                >
                  {slider && slider.map((item, index) => (
                    <div className="p-2">
                      <Card className="mx-auto customize-card h-100 shadow-sm border-0">
                        <Card.Img variant="top" src={imageList(`./img-${index + 1}.jpg`)} />
                        <Card.Body>
                          <Link className="link-title" to="/">Quaran</Link>
                          <div className="bottom-tile">
                            <Link>John Doe | 1 hr 30 mins</Link>
                          </div>
                        </Card.Body>
                      </Card>
                    </div>
                  ))
                  }

                </Carousel>

              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </div>
  )
}

export default New;