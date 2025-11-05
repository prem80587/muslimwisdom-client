import { Media1, TopBanner } from "../../components/frontend/Media"
import { Fragment, useEffect, useState } from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import { useSearchParams } from "react-router-dom";
import { BASEURL } from '../../utils/helper';
import axios from 'axios';

function SearchItem() {
  //eslint-disable-next-line
  const [searchParams, setSearchParams] = useSearchParams();
  const searchQuery = searchParams.get("text")
  const [data, setData] = useState([])
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    axios.get(`${BASEURL}/search/content?text=${searchQuery}`)
      .then((res) => {
        setData(res.data.data);
        setIsLoading(true)
      })
      .catch((err) => console.log(err));

    // eslint-disable-next-line
  }, [])

  return (
    <div id="SearchItem">
      <section className="main-sec relative py-10">
        <TopBanner
          leadTitle={`Search results for ${searchQuery}`}
        />
      </section>

      <section className="border-top py-5">
        <Container>
          <Row>
            {isLoading && data && data?.map((item, index) => (
              <Fragment key={index}>
                {(item.type === 'series' && item.series === undefined) &&
                  <Col key={index} lg={3} md={6} className="mb-4">
                    <Media1
                      slug={`/seriesitem/${item.slug}`}
                      thumbnail={item.thumbnail}
                      title={item.title}
                      episodes={item.totalEpisode}
                      type={item.type}
                      author={item?.author}
                    />
                  </Col>
                }
                {(item.type === 'series' && item.series !== undefined) &&
                  <Col key={index} lg={3} md={6} className="mb-4">
                    <Media1
                      slug={`/seriesitem/${item.series.slug}`}
                      thumbnail={item.series.thumbnail}
                      title={item.series.title}
                      episode={item?.episode}
                      type={item.type}
                      author={item?.author}
                    />
                  </Col>
                }
                {(item.type === 'video') &&
                  <Col key={index} lg={3} md={6} className="mb-4">
                    <Media1
                      slug={`/videos/${item.slug}`}
                      thumbnail={item.thumbnail}
                      title={item.title}
                      duration={item.duration}
                      type={item.type}
                      author={item?.author}
                    />
                  </Col>
                }
                {(item.type === 'audio') &&
                  <Col key={index} lg={3} md={6} className="mb-4">
                    <Media1
                      slug={`/videos/${item.slug}`}
                      thumbnail={item.thumbnail}
                      title={item.title}
                      duration={item.duration}
                      type={item.type}
                      author={item?.author}
                    />
                  </Col>
                }
                {(item.type === 'doc') &&
                  <Col key={index} lg={3} md={6} className="mb-4">
                    <Media1
                      author={item?.author}
                      slug={`/videos/${item.slug}`}
                      thumbnail={item.thumbnail}
                      title={item.title}
                      duration={false}
                      type={item.type}
                    />
                  </Col>
                }
              </Fragment>
            ))
            }
          </Row>
        </Container>
      </section>
    </div>
  )
}

export default SearchItem;