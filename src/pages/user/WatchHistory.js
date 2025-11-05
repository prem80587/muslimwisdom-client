import { Box, Container, Grid, Slider, Typography } from '@mui/material';
import { VideoSkeleton } from '../../components/frontend/Skeleton';
import { BASEURL, headers, checktoken } from '../../utils/helper';
import { Fragment, useEffect, useState } from 'react';
import Toaster from '../../components/common/Toaster';
import LibrarySidebar from './LibrarySidebar';
import { Card, Stack } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import axios from 'axios';

const WatchHistory = () => {
	const [history, setHistory] = useState([]);
	const [isLoading, setIsLoading] = useState(true)

	const formatDuration = (time) => {
		let hrs = 0, mins = 0, sec = 0
		hrs = Math.floor(time / 3600)
		mins = Math.floor((time % 3600) / 60)
		sec = Math.floor((time % 3600) % 60)
		return hrs > 0 ? { hrs, mins } : { mins, sec }
	}

	const getWatchHistoryItems = (id) => {
		setIsLoading(true)
		axios.get(`${BASEURL}/user/watchhistory/list`, {
			headers: headers()
		}).then((res) => {
			if (res.data.success === true) {
				setHistory(res.data.data);
			}
			setIsLoading(false)
		}).catch((err) => {
			setIsLoading(true)
			checktoken(err);
			if (err.response.data.error !== undefined) {
				toast.error(err.response.data.error);
			}
		})
	}

	useEffect(() => {
		getWatchHistoryItems()
	}, [])

	return (
		<section id="WatchHistory" className="border-top py-5">
			<Toaster />
			<Container>
				<Grid container spacing={2}>
					<Grid item xs={12} md="auto" className="pe-[16px] md:border-e-[1px] border-border">
						<LibrarySidebar />
					</Grid>
					<Grid item xs={12} md>
						<Box>
							<Grid item xs={12} className="pb-[12px]">
								<Typography variant="h3" className="text-2xl ff-lato text-gray-600 font-medium">Watch History</Typography>
							</Grid>
							{!isLoading ?
								<Grid container columnSpacing={2} rowSpacing={3}>
									{history?.map((item, index) => (
										<Fragment key={index}>
											{item?.videoinfo?.type === "series" &&
												<Grid item xs={12} sm={6} lg={4}>
													<Card as={Link} to={`/episodes/${item?.videoinfo?.slug}`} className="mx-auto customize-card h-100 shadow border-0 rounded-0 position-relative">
														<div className="position-relative">
															<Card.Img variant="top" src={item?.videoinfo?.thumbnail} className="rounded-0 vid-type" />
															<Slider
																value={Math.floor((item?.videoinfo?.currentduration / item?.videoinfo?.duration) * 100)}
																className="position-absolute bottom-0 start-0"
															/>
														</div>
														<Card.Body>
															<Stack gap={1}>
																<Stack direction="horizontal" className="votes" gap={2}>
																	<span className="me-auto">Episode {item?.videoinfo?.seriesname}</span>
																</Stack>
																<div className="top-tile d-flex">
																	<h6 className="title col">{item?.videoinfo?.title}</h6>
																</div>
																<div className="bottom-tile d-flex justify-content-between">
																	<span>S{item?.videoinfo?.seasoninfo} : Ep{item?.videoinfo?.episode}</span>
																	<span>
																		{formatDuration(item?.videoinfo?.duration).hrs !== undefined &&
																			`${formatDuration(item?.videoinfo?.duration).hrs} Hrs `
																		}
																		{formatDuration(item?.videoinfo?.duration).mins !== undefined &&
																			`${formatDuration(item?.videoinfo?.duration).mins} Mins `
																		}
																		{formatDuration(item?.videoinfo?.duration).sec !== undefined &&
																			`${formatDuration(item?.videoinfo?.duration).sec} Sec`
																		}
																	</span>
																</div>
															</Stack>
														</Card.Body>
													</Card>
												</Grid>
											}
											{item?.videoinfo?.type === "video" &&
												<Grid item xs={12} sm={6} lg={4}>
													<Card as={Link} to={`/videos/${item?.videoinfo?.slug}`} className="mx-auto customize-card h-100 shadow border-0 rounded-0 position-relative">
														<div className="position-relative">
															<Card.Img variant="top" src={item?.videoinfo?.thumbnail} className="rounded-0 vid-type" />
															<Slider
																value={Math.floor((item?.videoinfo?.currentduration / item?.videoinfo?.duration) * 100)}
																className="position-absolute bottom-0 start-0"
															/>
														</div>
														<Card.Body>
															<Stack gap={1}>
																<div className="top-tile d-flex">
																	<h6 className="title col">{item?.videoinfo?.title}</h6>
																</div>
																<div className="bottom-tile  d-flex justify-content-between">
																	<span>
																		{formatDuration(item?.videoinfo?.duration).hrs !== undefined &&
																			`${formatDuration(item?.videoinfo?.duration).hrs} Hrs `
																		}
																		{formatDuration(item?.videoinfo?.duration).mins !== undefined &&
																			`${formatDuration(item?.videoinfo?.duration).mins} Mins `
																		}
																		{formatDuration(item?.videoinfo?.duration).sec !== undefined &&
																			`${formatDuration(item?.videoinfo?.duration).sec} Sec`
																		}
																	</span>
																</div>
															</Stack>
														</Card.Body>
													</Card>
												</Grid>
											}
										</Fragment>
									))
									}
								</Grid> :
								<Grid container columnSpacing={2} rowSpacing={3}>
									{new Array(4).fill(0).map((_, i) => (
										<Grid key={`item-${i}`} item xs={12} sm={6} lg={4}>
											<VideoSkeleton />
										</Grid>
									))
									}
								</Grid>
							}

						</Box>
					</Grid>
				</Grid>
			</Container>
		</section>
	)

}

export default WatchHistory;