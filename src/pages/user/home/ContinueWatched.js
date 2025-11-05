import { Row, Col, Modal, Form, Spinner } from 'react-bootstrap';
import { VideoSkeleton } from '../../../components/frontend/Skeleton';
import { BASEURL, checktoken, headers } from '../../../utils/helper';
import { VideoCard1 } from '../../../components/frontend/MediaCard';
import Toaster from '../../../components/common/Toaster';
import { Fragment, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import "react-multi-carousel/lib/styles.css";
import Carousel from "react-multi-carousel";
import { useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import axios from 'axios';
import { Container } from '@mui/material';

const ContinueWatched = () => {
	const [watched, setWatched] = useState([])
	const [isLoading, setIsLoading] = useState(true)

	const navigate = useNavigate()
	const [videoId, setVideoId] = useState("")
	const [playlists, setPlaylists] = useState([])
	const [showModal, setShowModal] = useState(false)
	const [listLoading, setListLoading] = useState(false)
	const { role } = useSelector(state => state.AuthSlice)
	const [checkedPlaylist, setCheckedPlaylist] = useState([])

	const handleWatch = (e, type, id) => {
		e.preventDefault()
		navigate(`${role === 'user' ? '/user' : '/admin'}/video/player/${type}/${id}`)
	}

	const addToPlaylistBtn = (e, type, id) => {
		setListLoading(false)
		e.preventDefault()
		setVideoId(id)
		setShowModal(true);
		updatedPlaylist(type, id)
	}

	const playlistList = () => {
		setPlaylists([])
		axios.get(`${BASEURL}/user/playlists`, {
			headers: headers()
		}).then((res) => {
			if (res.data.success === true) {
				setPlaylists(res.data.data)
				setListLoading(true)
			}
		}).catch((err) => {
			checktoken(err);
			setListLoading(true)
		})
	}

	function updatedPlaylist(type, id) {
		axios.get(`${BASEURL}/admin/item/file/${type}/${id}`, {
			headers: headers()
		}).then((res) => {
			findCheckedPlaylist(res?.data?.data);
		}).catch((err) => {
			checktoken(err);
			setListLoading(true)
		})
	}

	const findCheckedPlaylist = (data) => {
		setCheckedPlaylist([]);
		let arr = []
		data.favorites !== undefined && arr.push('favorites')
		data.watchlaters !== undefined && arr.push('watchlaters')
		const playlistitem = data?.playlistitems.map(({ playlist }) => playlist)
		arr = [...arr, ...playlistitem]
		setCheckedPlaylist(arr);
		playlistList()
	}

	const handleAddRemoveVideo = (e, playlist) => {
		if (e.target.checked) {
			addToPlaylist(playlist, videoId, 46)
		} else {
			removeFromPlaylist(playlist, videoId, 46)
		}
	}

	const addToPlaylist = (playlist, video, duration = 0) => {
		const formData = {
			playlist,
			video,
			duration
		}
		axios.post(`${BASEURL}/add/playlist/item`, formData, {
			headers: headers(),
		}).then((res) => {
			toast.success(res?.data?.msg);
		}).catch((err) => {
			checktoken(err);
			if (err.response.data.error !== undefined) {
				toast.error(err.response.data.error);
			}
		})
	}

	const removeFromPlaylist = (playlist, video) => {
		axios.delete(`${BASEURL}/delete/playlist/item/${playlist}/${video}`, {
			headers: headers(),
		}).then((res) => {
			toast.success(res?.data?.msg);
		}).catch((err) => {
			checktoken(err);
			if (err.response.data.error !== undefined) {
				toast.error(err.response.data.error);
			}
		})
	}

	const addToWatchLater = (video, duration) => {
		const formData = {
			video,
			duration
		}
		axios.post(`${BASEURL}/add/watchlater/`, formData, {
			headers: headers(),
		}).then((res) => {
			toast.success(res?.data?.msg);
		}).catch((err) => {
			checktoken(err);
			if (err.response.data.error !== undefined) {
				toast.error(err.response.data.error);
			}
		})
	}

	const removeFromWatchLater = (video) => {
		axios.delete(`${BASEURL}/delete/watchlater/${video}`, {
			headers: headers(),
		}).then((res) => {
			toast.success(res?.data?.msg);
		}).catch((err) => {
			checktoken(err);
			if (err.response.data.error !== undefined) {
				toast.error(err.response.data.error);
			}
		})
	}

	const handleAddRemoveWatchLater = (e) => {
		if (e.target.checked) {
			addToWatchLater(videoId, 0)
		} else {
			removeFromWatchLater(videoId)
		}
	}

	const addToFavourite = (video, duration) => {
		const formData = {
			video,
			duration
		}
		axios.post(`${BASEURL}/add/favorite`, formData, {
			headers: headers(),
		}).then((res) => {
			toast.success(res?.data?.msg);
		}).catch((err) => {
			checktoken(err);
			if (err.response.data.error !== undefined) {
				toast.error(err.response.data.error);
			}
		})
	}

	const removeFromFavourite = (video) => {
		axios.delete(`${BASEURL}/delete/favorite/${video}`, {
			headers: headers(),
		}).then((res) => {
			toast.success(res?.data?.msg);
		}).catch((err) => {
			checktoken(err);
			if (err.response.data.error !== undefined) {
				toast.error(err.response.data.error);
			}
		})
	}

	const handleAddRemoveFavourite = (e) => {
		if (e.target.checked) {
			addToFavourite(videoId, 0)
		} else {
			removeFromFavourite(videoId)
		}
	}

	const UserContinueWatchedItems = () => {
		setIsLoading(true)
		axios(`${BASEURL}/user/continue/watched`, {
			headers: headers()
		}).then((res) => {
			if (res?.data?.success === true) {
				setWatched(res.data?.data)
			}
			setIsLoading(false)
		}).catch((err) => setIsLoading(false));
	}

	useEffect(() => {
		UserContinueWatchedItems()
	}, [])

	return (
		<Fragment>
			<Toaster />
			<Container id="continue-watched" className="mb-5 position-relative">
				{isLoading === true ?
					<Row>
						<Col md={3} className="mb-4">
							<VideoSkeleton />
						</Col>
						<Col md={3} className="mb-4">
							<VideoSkeleton />
						</Col>
						<Col md={3} className="mb-4">
							<VideoSkeleton />
						</Col>
						<Col md={3} className="mb-4">
							<VideoSkeleton />
						</Col>
					</Row> :
					<Fragment>
						{(watched.length > 3) ?
							<Carousel
								additionalTransfrom={0}
								arrows
								autoPlaySpeed={3000}
								centerMode={false}
								className="py-2"
								dotListClass=""
								draggable
								focusOnSelect={false}
								infinite={false}
								itemClass="series-item"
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
										items: 4,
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
								sliderClass=""
								slidesToSlide={4}
								swipeable
							>
								{watched?.map((item, index) => (
									<div className={`p-2 h-100`}>
										<VideoCard1
											slug={`/videos/${item?.videoinfo?.slug}`}
											thumbnail={item?.videoinfo?.thumbnail}
											title={item?.videoinfo?.type === "series" ? item?.videoinfo?.seriesname : item?.videoinfo?.title}
											badge={false}
											reactBtns={false}
											type={item?.videoinfo?.type}
											duration={item?.videoinfo?.type === "series" ? "" : item?.videoinfo?.duration}
											watchNowFun={(e) => handleWatch(e, item?.videoinfo?.type, item?.videoinfo?._id)}
											watchText={item?.videoinfo?.type === "series" && `Watch S${item?.videoinfo?.seasoninfo}:E${item?.videoinfo?.episode}`}
											addToPlaylistFun={(e) => addToPlaylistBtn(e, item?.videoinfo?.type, item?.videoinfo?._id)}
											totalEpisode={item?.videoinfo?.type === "series" && item?.videoinfo?.totalEpisodes}
										/>
									</div>
								))}
							</Carousel>
							:
							<Row className="m-0 align-items-stretch">
								{watched?.map((item, index) => (
									<Fragment key={index}>
										<Col lg={3} className={`p-2`} key={index}>
											<VideoCard1
												slug={`/videos/${item?.videoinfo?.slug}`}
												thumbnail={item?.videoinfo?.thumbnail}
												title={item?.videoinfo?.type === "series" ? item?.videoinfo?.seriesname : item?.videoinfo?.title}
												badge={false}
												reactBtns={false}
												type={item?.videoinfo?.type}
												duration={item?.videoinfo?.type === "series" ? "" : item?.videoinfo?.duration}
												watchNowFun={(e) => handleWatch(e, item?.videoinfo?.type, item?.videoinfo?._id)}
												watchText={item?.videoinfo?.type === "series" && `Watch S${item?.videoinfo?.seasoninfo}:E${item?.videoinfo?.episode}`}
												addToPlaylistFun={(e) => addToPlaylistBtn(e, item?.videoinfo?.type, item?.videoinfo?._id)}
												totalEpisode={item?.videoinfo?.type === "series" && item?.videoinfo?.totalEpisodes}
											/>
										</Col>
									</Fragment>
								))}
							</Row>
						}
					</Fragment>
				}
			</Container>

			<Modal show={showModal} onHide={() => {
				setShowModal(false)
			}} className="video-modal" style={{ zIndex: "9999" }}
			>
				<Modal.Header closeButton>
					<Modal.Title>Add to Playlist..</Modal.Title>
				</Modal.Header>
				{listLoading ?
					<Modal.Body>
						<Form.Check type="checkbox" label="Favorite" id="favorite" onClick={handleAddRemoveFavourite} defaultChecked={checkedPlaylist.includes('favorites')} />
						<Form.Check type="checkbox" label="Watch Later" id="watch-later" onClick={handleAddRemoveWatchLater} defaultChecked={checkedPlaylist.includes('watchlaters')} />
						{playlists?.length > 0 && playlists.map((item, index) => (
							<Form.Check
								key={index}
								type="checkbox"
								label={item.title}
								id={item.slug}
								onClick={(e) => { handleAddRemoveVideo(e, item._id) }}
								defaultChecked={checkedPlaylist.includes(item._id)}
							/>
						))
						}
					</Modal.Body> :
					<Modal.Body className="text-center p-5">
						<Spinner style={{ color: "#003366" }} />
					</Modal.Body>
				}
			</Modal>

		</Fragment>
	)
}
export default ContinueWatched;