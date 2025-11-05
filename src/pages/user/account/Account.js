import { Box, Container, Grid, Typography, Button, Chip, Alert } from '@mui/material';
import ButtonSpinner from '../../../components/frontend/ButtonSpinner';
import { headers, checktoken, BASEURL } from '../../../utils/helper'
import { addAuth } from '../../../redux/slices/AuthSlice'
import Toaster from '../../../components/common/Toaster'
import { useDispatch, useSelector } from 'react-redux'
import ClearIcon from '@mui/icons-material/Clear';
import LibrarySidebar from '../LibrarySidebar';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { Card } from 'react-bootstrap'
import moment from 'moment';
import axios from 'axios'

const Account = () => {
	const dispatch = useDispatch();
	const [spinner, setSpinner] = useState()
	const user = useSelector(state => state.AuthSlice)

	const CancelSubscription = (id) => {
		setSpinner(true);
		axios.get(`${BASEURL}/admin/subscription/cancel/${id}`, {
			headers: headers(),
		}).then((res) => {
			if (res?.data?.success === true) {
				dispatch(addAuth(res.data.data));
				toast.success(res.data.msg);
			}
			setSpinner(false);
		}).catch((err) => {
			checktoken(err);
			setSpinner(false);
			if (err?.response?.data?.success === false) {
				toast.error(err.response.data.error);
			}
		})
	}

	useEffect(() => { }, [user])

	return (
		<section id="Playlist" className="border-top py-10">
			<Toaster />
			<Container>

				<Grid container spacing={2}>
					<Grid item xs={12} md="auto" className="pe-[16px] md:border-e-[1px] border-border">
						<LibrarySidebar />
					</Grid>
					<Grid item xs={12} sm={8} md={6} className="md:mx-auto">
						<Card>
							<Card.Header className="m-0">
								<Grid item xs={12} className="pb-[12px] d-flex align-items-start justify-content-between m-0">
									<Typography variant="h3" className="text-2xl ff-lato text-gray-600 font-medium m-0">Account</Typography>
									<div className="d-flex">
										{(user?.currentplan?.subscriptionid && user?.currentplan?.status !== 'canceled') &&
											<Button className="primary-blue-btn ff-lato me-2" onClick={() => { CancelSubscription(user?.currentplan?.subscriptionid) }}><ClearIcon className="me-2" />Cancel Subscription {spinner === true && <ButtonSpinner />}</Button>
										}
										<Button LinkComponent={Link} to="/membership" className="primary-blue-btn ff-lato" > upgrade </Button>
									</div>

								</Grid>
							</Card.Header>
							<Card.Body>
								{(user?.status === 'canceled') &&
									<Grid item xs={12} className="pb-[12px] mb-2">
										<Alert severity="warning">Memebrship has been cancelled.</Alert>
									</Grid>
								}
								<Box>
									<Grid container>
										<Grid item xs={12}>
											<Typography variant="h3" className="text-lg ff-lato text-gray-600 pb-[6px] border-b-[1px] border-border">
												<span className="font-medium">Plan :</span> {user?.plan ?? "Free Plan"}
											</Typography>
											{user?.expiredplan &&
												<Typography variant="h3" className="text-lg ff-lato text-gray-600 pb-[6px] border-b-[1px] border-border">
													<span className="font-medium">Valid Till :</span> {moment(user?.expiredplan).format("MMM DD, YYYY")}
												</Typography>
											}
											{(user?.expiredplan && user?.currentplan?.status !== 'canceled') &&
												<Typography variant="h3" className="text-lg ff-lato text-gray-600 pb-[6px] border-b-[1px] border-border">
													<span className="font-medium">Next Payment Date :</span> {moment(user?.expiredplan).format("MMM DD, YYYY")}, will be <strong>${parseFloat(user?.currentplan?.amount).toFixed(2)}</strong>
												</Typography>
											}
											<Typography variant="h3" className="text-lg ff-lato text-gray-600 pb-[6px] border-b-[1px] border-border">
												<span className="font-medium text-capitalize">Status :</span> <span className="text-capitalize">{
													user?.status &&
													<Chip label={user?.status} color="success" />
												}</span>
											</Typography>
											<Typography variant="h3" className="text-lg ff-lato text-gray-600 pb-[6px] border-b-[1px] border-border">
												<span className="font-medium text-capitalize">Total Words :</span> <span className="text-capitalize">{
													<Chip label={user?.total_words} color="success" />
												}</span>
											</Typography>
										</Grid>
									</Grid>
								</Box>
							</Card.Body>
						</Card>
					</Grid>
				</Grid>
			</Container>
		</section>
	)
}

export default Account;