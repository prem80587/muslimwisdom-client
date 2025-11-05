import { Row, Col, Modal, Form, Spinner } from 'react-bootstrap';
import { HomePageMedia } from '../../../components/frontend/MediaCard';
import { VideoSkeleton } from '../../../components/frontend/Skeleton';
import { BASEURL, checktoken, headers } from '../../../utils/helper';
import Toaster from '../../../components/common/Toaster';
import { useDispatch, useSelector } from 'react-redux';
import { Fragment, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import "react-multi-carousel/lib/styles.css";
import Carousel from "react-multi-carousel";
import {
	REMOVE_FROM_WATCH_LATER,
	REMOVE_FROM_FAVORITES,
	REMOVE_FROM_PLAYLIST,
	ADD_TO_WATCH_LATER,
	ADD_TO_FAVORITES,
	ADD_TO_PLAYLIST,
} from '../../../redux/saga/sagaConst';
import axios from 'axios';
import { Container } from '@mui/material';

const ContinuWatching = () => {
	const navigate = useNavigate()
	const dispatch = useDispatch()
	const [videoId, setVideoId] = useState("")
	const [watching, setWatching] = useState([])
	const [playlists, setPlaylists] = useState([])
	const [isLoading, setIsLoading] = useState(true)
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

	const updatedPlaylist = (type, id) => {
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

	const handlePlaylist = (e, playlist) => {
		if (e.target.checked) {
			const formData = {
				playlist,
				video: videoId,
				duration: 0
			}
			dispatch({ type: ADD_TO_PLAYLIST, payload: formData })
		} else {
			dispatch({ type: REMOVE_FROM_PLAYLIST, payload: { playlist, video: videoId } })
		}
	}

	const handleWatchLater = (e) => {
		if (e.target.checked) {
			const formData = {
				video: videoId,
				duration: 0
			}
			dispatch({ type: ADD_TO_WATCH_LATER, payload: formData })
		} else {
			dispatch({ type: REMOVE_FROM_WATCH_LATER, payload: videoId })
		}
	}

	const handleFavourite = (e) => {
		if (e.target.checked) {
			const formData = {
				video: videoId,
				duration: 0
			}
			dispatch({ type: ADD_TO_FAVORITES, payload: formData })
		} else {
			dispatch({ type: REMOVE_FROM_FAVORITES, payload: videoId })
		}
	}

	const UserContinueWatchItems = () => {
		setIsLoading(true)
		axios(`${BASEURL}/user/continue/watching`, {
			headers: headers()
		}).then((res) => {
			if (res?.data?.success === true) {
				setWatching(res.data?.data)
			}
			setIsLoading(false)
		}).catch((err) => setIsLoading(false));
	}

	useEffect(() => {
		UserContinueWatchItems()
	}, [])

	return (
		<Fragment>
			<Toaster />
			<Container id="continue-watching" className="mb-5 position-relative">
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
						{(watching.length > 3) ?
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
								{watching?.map((item, index) => (
									<div className={`p-2 h-100`} key={index}>
										{(item.type === undefined && Object.keys(item?.videoinfo).length > 0) &&
											<HomePageMedia
												customtype={'video'}
												author={item?.videoinfo?.authorinfo}
												duration={item?.videoinfo?.duration}
												thumbnail={item?.videoinfo?.thumbnail}
												slug={`/videos/${item?.videoinfo?.slug}`}
												title={item?.videoinfo?.type === "series" ?
													item?.videoinfo?.seriesname :
													item?.videoinfo?.title
												}
												watchNowFun={(e) => handleWatch(e, item?.videoinfo?.type, item?.videoinfo?._id)}
												watchText={item?.videoinfo?.type === "series" && `Watch S${item?.videoinfo?.seasoninfo}:E${item?.videoinfo?.episode}`}
												addToPlaylistFun={(e) => addToPlaylistBtn(e, item?.videoinfo?.type, item?.videoinfo?._id)}
											/>
										}
									</div>
								))}
							</Carousel>
							:
							<Row className="m-0 align-items-stretch">
								{watching?.map((item, index) => (
									<Col lg={3} className={`p-2`} key={index}>
										<HomePageMedia
											customtype={'video'}
											author={item?.videoinfo?.authorinfo}
											duration={item?.videoinfo?.duration}
											thumbnail={item?.videoinfo?.thumbnail}
											slug={`/videos/${item?.videoinfo?.slug}`}
											title={item?.videoinfo?.type === "series" ?
												item?.videoinfo?.seriesname :
												item?.videoinfo?.title
											}
											watchNowFun={(e) => handleWatch(e, item?.videoinfo?.type, item?.videoinfo?._id)}
											watchText={item?.videoinfo?.type === "series" && `Watch S${item?.videoinfo?.seasoninfo}:E${item?.videoinfo?.episode}`}
											addToPlaylistFun={(e) => addToPlaylistBtn(e, item?.videoinfo?.type, item?.videoinfo?._id)}
										/>
									</Col>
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
						<Form.Check type="checkbox" label="Favorite" id="favorite" onClick={handleFavourite} defaultChecked={checkedPlaylist.includes('favorites')} />
						<Form.Check type="checkbox" label="Watch Later" id="watch-later" onClick={handleWatchLater} defaultChecked={checkedPlaylist.includes('watchlaters')} />
						{playlists?.length > 0 && playlists.map((item, index) => (
							<Form.Check
								key={index}
								type="checkbox"
								label={item?.title}
								id={item?.slug}
								onClick={(e) => { handlePlaylist(e, item?._id) }}
								defaultChecked={checkedPlaylist.includes(item?._id)}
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

export default ContinuWatching;