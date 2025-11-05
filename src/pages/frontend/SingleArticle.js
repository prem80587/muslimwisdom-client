import { Box, Container, Grid, Typography } from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";
import Media from "../../components/frontend/Media";
import "react-multi-carousel/lib/styles.css";
import { BASEURL } from "../../utils/helper";
import { useEffect, useState } from "react";
import moment from 'moment';
import axios from "axios";

function SingleArticle() {
  const navigate = useNavigate()
  const { article } = useParams()
  const [data, setData] = useState([])
  const urlRegex = />(https?:\/\/[^\s]+)</g
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    axios(`${BASEURL}/articles/${article}`)
      .then((res) => {
        setData(res.data)
        setIsLoading(true)
      })
      .catch((err) => {
        console.log(err)
      })

    // eslint-disable-next-line
  }, [navigate])

  return (
    <div id="SingleArticle">
      <section className="py-10 border-t-[1px] border-solid border-border">
        <Container>
          <Grid container>
            {isLoading &&
              <Grid item xs={12} md={10}>
                <div className="content pb-4">
                  <Typography variant="h3" className="ff-jost text-3xl pb-[8px]">{data?.data?.title}</Typography>
                  <p>
                    {data?.data?.author &&
                      <span>By {data?.data?.author?.name}</span>
                    }
                    {data?.data?.createdAt &&
                      <span> | {moment(data?.data?.createdAt).format("MMM DD, YYYY")}</span>
                    }
                    {data?.data?.category &&
                      <span> | {data?.data?.category?.name}</span>
                    }
                  </p>
                </div>
                <div className="article-img" style={{ height: "400px" }}>
                  <img className="w-100 object-fit-cover h-100" src={data?.data?.banner} alt="img" />
                </div>
              </Grid>
            }
          </Grid>
          <Grid item xs={12} md={10}>
            <Box className="paragraph pt-7" dangerouslySetInnerHTML={{ __html: data?.data?.description.replaceAll(urlRegex, '>Click Here</a><') }} />
          </Grid>
        </Container>
      </section>

      <section className="pb-10">
        <Container>
          <Typography variant="h3" className="ff-jost text-3xl pb-[8px]">Related Articles</Typography>
          <Grid container spacing={2}>
            {isLoading && data?.related?.map((item, index) => (
              <Grid item key={`item-${index}`} xs={12} sm={6} md={4} lg={3}>
                <Media
                  slug={`/single-blog/${item?.slug}`}
                  thumbnail={item?.thumbnail}
                  title={item?.title}
                  reactBtns={false}
                  type={"article"}
                  badge={false}
                />
              </Grid>
            ))
            }
          </Grid>
        </Container>
      </section>
    </div >
  )
}

export default SingleArticle;