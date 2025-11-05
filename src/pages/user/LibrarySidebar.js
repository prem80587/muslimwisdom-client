

import { BASEURL, headers, checktoken } from '../../utils/helper'
import { Modal, Form } from 'react-bootstrap';
import { icons } from "../../assets/js/icons"
import Toaster from '../../components/common/Toaster'
import React, { Fragment, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify'
import axios from 'axios';
import { Button, Stack } from '@mui/material';

const menus = [
	{ text: "Watch Later", slug: `/user/playlist/${"default"}`, icon: icons.MuiWatchLater },
	{ text: "Favorites", slug: "/user/playlists/favorite", icon: icons.MuiStarRate },
	{ text: "Watch History", slug: "/user/playlists/watch-history", icon: icons.MuiTimelapse },
]

const LibrarySidebar = () => {
	const navigate = useNavigate()
	const [title, setTitle] = useState('');
	const [show, setShow] = useState(false);
	const [playlists, setPlaylists] = useState([]);

	const CreatePlaylist = () => {
		axios.post(`${BASEURL}/create/playlist`, { title: title }, {
			headers: headers()
		}).then((res) => {
			if (res.data.success === true) {
				toast.success(res.data.msg);
			}
			setShow(false);
			PlayListList()
		}).catch((err) => {
			checktoken(err);
			if (err.response.data.error !== undefined) {
				toast.error(err.response.data.error);
			}
		})
	}

	const PlayListList = () => {
		axios.get(`${BASEURL}/user/playlists`, {
			headers: headers()
		}).then((res) => {
			if (res.data.success === true) {
				setPlaylists(res.data.data);
			}
		}).catch((err) => {
			checktoken(err);
			if (err.response.data.error !== undefined) {
				// toast.error(err.response.data.error);
			}
		})
	}

	useEffect(() => {
		PlayListList()
	}, [navigate])

	return (
		<Fragment>
			<Toaster />
			<Stack spacing={2} className="user-library-menu">
				<h2 className="heading-h2">My Library</h2>
				{menus.map((menu, i) => (
					<Button
						key={`item-${i}`}
						LinkComponent={Link}
						to={menu.slug}
						className="normal-case text-nowrap text-lg font-medium ff-lato text-gray-600 justify-start"
						startIcon={<menu.icon className="text-xl text-white bg-primary-light rounded-full" />}
					>{menu.text}
					</Button>
				))
				}
			</Stack>
			<Stack spacing={2} className="mt-4">
				<h2 className="heading-h2">My Custom Playlists</h2>
				<Button
					onClick={() => { setShow(true) }}
					className="normal-case text-nowrap text-lg font-medium ff-lato text-gray-600 justify-start"
					startIcon={<icons.MuiAddCircleIcon className="text-xl text-white bg-primary-light rounded-full" />}
				>Create New Playlist
				</Button>
				{playlists?.length > 0 && playlists.map((item, i) => (
					<Button
						key={`item-${i}`}
						LinkComponent={Link}
						to={`/user/playlists/item/${item.slug}`}
						className="normal-case text-nowrap text-lg font-medium ff-lato text-gray-600 justify-start"
						startIcon={<icons.MuiSubscriptions className="text-primary-light" />}
					>{item.title}
					</Button>
				)
				)}
			</Stack>
			<Modal className="playlist-modal" show={show} onHide={() => { setShow(false) }}>
				<Modal.Header closeButton>
					<Modal.Title>Create New Playlist</Modal.Title>
				</Modal.Header>
				<Modal.Body>
					<Form.Control className='custom-input-field mb-3' type="text" placeholder="New Playlist Name" value={title} onChange={(e) => { setTitle(e.target.value) }} />
					{title.length < 4 ?
						<Button variant="primary" className="w-full bg-primary-light hover:bg-primary-main text-white opacity-50" disabled>
							Save New Playlist
						</Button> :
						<Button variant="primary" className="w-full bg-primary-light hover:bg-primary-main text-white" onClick={CreatePlaylist}>
							Save New Playlist
						</Button>
					}
				</Modal.Body>
			</Modal>
		</Fragment>

	)
}

export default LibrarySidebar;