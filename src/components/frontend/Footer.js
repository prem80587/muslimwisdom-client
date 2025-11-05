import { Box, Container, Grid, IconButton, Stack, Typography } from "@mui/material";
import ContactMailModal from '../common/ContactMailModal'
import logo from '../../assets/images/logo.png';
import { icons } from "../../assets/js/icons";
import { Link } from 'react-router-dom';
import { useState } from "react";

function Footer() {
	const date = new Date()
	const year = date.getFullYear()
	const [open, setOpen] = useState(false)

	const handleClose = () => {
		setOpen(false);
	};

	const handleShow = () => {
		setOpen(true);
	};

	return (
		<div id="Footer">
			<ContactMailModal handleClose={handleClose} open={open} />
			<footer className="primary-bg text-white">
				<Container className="py-6 sm:py-10">
					<Grid container spacing={2}>
						<Grid item xs={12} sm={6} md={4}>
							<Stack spacing={{ xs: 1, md: 3 }}>
								<Link to="/" className="inline-block">
									<Box className="flex items-center justify-center sm:justify-start">
										<img className="min-w-[40px] max-w-[60px] aspect-square w-100 h-100 rounded-full object-fit-cover" src={logo} alt="img" />
										<span className="ms-2 fs-2 fw-bolder ff-jost">Muslimwisdom</span>
									</Box>
								</Link>
								<Stack direction="row" spacing={1.5} className="social-icons hidden sm:flex">
									<Box>Follow Us:</Box>
									<IconButton LinkComponent={Link} to="https://www.facebook.com/Muslimwisdom1" size="small" className="bg-white text-primary-dark">
										{icons.FacebookIcon_1}
									</IconButton>
									<IconButton LinkComponent={Link} to="https://twitter.com/canws_tech" size="small" className="bg-white text-primary-dark">
										{icons.TwitterIcon_1}
									</IconButton>
									<IconButton LinkComponent={Link} to="https://www.linkedin.com/company/canwstechnologies" size="small" className="bg-white text-primary-dark">
										{icons.LinkedinInIcon_1}
									</IconButton>
									<IconButton LinkComponent={Link} to="https://www.instagram.com/muslimwisdom1/" size="small" className="bg-white text-primary-dark">
										{icons.InstagramIcon_1}
									</IconButton>
								</Stack>
							</Stack>
						</Grid>
						<Grid item xs={12} sm={6} className="footer-menu">
							<Typography variant="h5" className="ff-jost font-medium">Quick Links</Typography>
							<Grid container spacing={2}>
								<Grid item xs={12} md={6}>
									<Stack spacing={1}>
										<Link to="mailto:wisdomhub11@gmail.com">wisdomhub11@gmail.com</Link>
										<Link to="/">Community Guidelines</Link>
										<Link to="/term-and-conditions">Terms of Use & Privacy</Link>
										<Link to="/" onClick={(e) => { e.preventDefault(); handleShow() }}>Contact Us</Link>
										<Link to="/faqs">FAQ</Link>
									</Stack>
								</Grid>
								<Grid item xs={12} className="sm:hidden block">
									<Stack direction="row" spacing={1.5} className="social-icons justify-center">
										<Box>Follow Us:</Box>
										<IconButton LinkComponent={Link} to="https://www.facebook.com/Muslimwisdom1" size="small" className="bg-white text-primary-dark">
											{icons.FacebookIcon_1}
										</IconButton>
										<IconButton LinkComponent={Link} to="https://twitter.com/canws_tech" size="small" className="bg-white text-primary-dark">
											{icons.TwitterIcon_1}
										</IconButton>
										<IconButton LinkComponent={Link} to="https://www.linkedin.com/company/canwstechnologies" size="small" className="bg-white text-primary-dark">
											{icons.LinkedinInIcon_1}
										</IconButton>
										<IconButton LinkComponent={Link} to="https://www.instagram.com/muslimwisdom1/" size="small" className="bg-white text-primary-dark">
											{icons.InstagramIcon_1}
										</IconButton>
									</Stack>
								</Grid>
							</Grid>
							<Stack spacing={2}>
								{/* <Link to="/">Events & Retreats</Link> */}
								{/* <Link to="/">Help Center</Link> */}
								{/* <Link to="/">Membership</Link> */}
								{/* <Link to="/">Subscribe</Link> */}
								{/* <Link to="/">Contact Us</Link> */}
								{/* <Link to="/">About Us</Link> */}
								{/* <Link to="/">Feedback</Link> */}
								{/* <Link to="/">Sitemap</Link> */}
							</Stack>
						</Grid>
						{/* <Col md={3}>
								<h5>Latest News</h5>
								<Stack gap={2}>
									<p>Non consectetur a erat nam urna duis?</p>
									<p>Feugiat scelerisque varius morbi enim nunc faucibus a pellentesque?</p>
									<p>Ac odio tempor orci dapibus. Aliquam eleifend mi in nulla?</p>
								</Stack>
							</Col> */}
					</Grid>
				</Container>
				<div className="py-3 text-center border-top">
					<p className="text-white mb-0">Muslim Wisdom &copy; {year} - All rights reserved.</p>
				</div>
			</footer>
		</div>
	)
}

export default Footer
