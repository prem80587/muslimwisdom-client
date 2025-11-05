import { Col, Row, Modal, Form, Spinner } from 'react-bootstrap';
import { HomePageMedia } from '../../../components/frontend/MediaCard';
import { BASEURL, checktoken, headers, slickSettings } from '../../../utils/helper';
import Toaster from '../../../components/common/Toaster';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import "react-multi-carousel/lib/styles.css";
import Carousel from "react-multi-carousel";
import { Fragment, useState } from 'react';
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

const LatestSeries = ({ latestSeries }) => {
	const navigate = useNavigate()
	const dispatch = useDispatch()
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

	return (
		<Fragment>
			<Toaster />
			<Container id="latest-series" className="mb-5 position-relative">
				{
					latestSeries?.series &&
					<h3 className='lead-title px-2' style={{ color: '#000' }}>{latestSeries?.series?.title ? latestSeries?.series?.title : ''}</h3>
				}
				<Carousel {...slickSettings}>
					{latestSeries.episods.map((item, index) => (
						<div className={`p-2 h-100`} key={index} >
							<HomePageMedia
								customtype={'video'}
								slug={`/videos/${item?.slug}`}
								thumbnail={item?.thumbnail}
								title={item?.title}
								seasonNo={item?.seasontitle}
								author={latestSeries?.series?.author}
								episodeNo={item?.episode}
								duration={item?.duration}
								watchNowFun={(e) => handleWatch(e, item?.type, item?._id)}
								addToPlaylistFun={(e) => addToPlaylistBtn(e, item?.type, item?._id)}
							/>
						</div>
					))
					}
				</Carousel>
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
								label={item.title}
								id={item.slug}
								onClick={(e) => { handlePlaylist(e, item._id) }}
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

export default LatestSeries;