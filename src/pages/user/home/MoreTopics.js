import { Box, Button, Container, Grid } from "@mui/material";
import Carousel from "react-multi-carousel";
import { BASEURL, headers, slickSettings } from "../../../utils/helper";
import { Fragment, useEffect, useState } from "react";
import axios from "axios";
import { VideoSkeleton } from "../../../components/frontend/Skeleton";
import { HomePageMedia } from "../../../components/frontend/MediaCard";
import { Link } from "react-router-dom";

const MoreTopics = ({ moreTopics }) => {
	const [loading, setLoading] = useState(true)
	const [data, setData] = useState([])

	const getVideos = (id) => {
		setLoading(true)
		axios.get(`${BASEURL}/topic/content/${id}`, {
			headers: headers()
		}).then((res) => {
			setData(res.data?.data);
		}).catch((err) => {
			console.log(err);
		}).finally(() => {
			setLoading(false)
		})
	}
	useEffect(() => {
		getVideos(moreTopics[0]?._id)

		// eslint-disable-next-line
	}, [])

	return (
		<section className="py-10">
			<Container id="more-topics" className="mb-5 position-relative z-[100]">
				<Box className="flex justify-between">
					<h3 className="lead-title px-2" style={{ color: '#000' }}>More Topics</h3>
					<Button LinkComponent={Link} to="/topic" className="normal-case ff-lato">View all topics..</Button>
				</Box>
				<Carousel {...slickSettings} className="h-auto min-h-[60px]">
					{moreTopics.map((item, index) => (
						<div className="text-black" key={index} >
							<Button className="capitalize text-start justify-start ff-lato font-medium text-gray-700 hover:text-primary-main" onClick={() => { getVideos(item?._id) }} disableRipple>{item?.name}</Button>
						</div>
					))}
				</Carousel>
				{loading ?
					<Grid container spacing={2}>
						{new Array(4).fill(0).map((_, i) => (
							<Grid key={i} item xs={12} sm={6} md={3}>
								<VideoSkeleton />
							</Grid>
						))
						}
					</Grid> :
					<Carousel {...slickSettings} className="h-auto">
						{data.map((item, i) => (
							<Fragment key={i}>
								{(Object.keys(item?.seriesinfo).length > 0) &&
									<div className="p-2 h-full">
										<HomePageMedia
											customtype={'video'}
											videoActions={false}
											title={item?.seriesinfo?.title}
											author={item?.seriesinfo?.authorinfo}
											thumbnail={item?.seriesinfo?.thumbnail}
											slug={`/videos/${item?.seriesinfo?.slug}`}
											totalEpisode={item?.seriesinfo?.totalEpisodes}
										/>
									</div>
								}
								{(Object.keys(item?.videoinfo).length > 0) &&
									<div className="p-2 h-full">
										<HomePageMedia
											customtype={'video'}
											videoActions={false}
											title={item?.videoinfo?.title}
											duration={item?.videoinfo?.duration}
											author={item?.videoinfo?.authorinfo}
											thumbnail={item?.videoinfo?.thumbnail}
											slug={`/videos/${item?.videoinfo?.slug}`}
										/>
									</div>
								}
							</Fragment>
						))}
					</Carousel>
				}
			</Container>
		</section>
	)
}

export default MoreTopics;