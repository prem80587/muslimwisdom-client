import { Accordion, AccordionDetails, AccordionSummary, Box, Container, Grid, Typography } from '@mui/material';
import { icons } from '../../assets/js/icons';
import { images } from '../../assets/images';
import { Link } from 'react-router-dom';

const faqs = [
  { que: "What is MuslimWisdom ?", ans: (<><Link to="http://MuslimWisdom.net">Muslim Wisdom</Link> is a pioneering platform dedicated to sharing the invaluable insights and teachings of the Greatest Muslim scholars with the world. Our mission is to break down language barriers by providing access to these profound lectures and teachings in over 80 languages. What makes us feel proud, is our innovative AI-Powered research tools for individuals seeking to delve deeper into these teachings. At <Link to="http://MuslimWisdom.net">Muslim Wisdom</Link> , we believe in removing all barriers to the dissemination of Islamic knowledge, making it accessible to all who seek it.</>) },
  { que: "Is the content on MuslimWisdom trustworthy?", ans: (<>Yes, all content on <Link to="http://MuslimWisdom.net">Muslim Wisdom</Link> is sourced directly from the original lectures, articles, books, videos, audios, and official websites of the authors. We ensure the utmost authenticity by providing direct links to the source material in its original form. No alterations or modifications are made to the content, preserving its integrity and trustworthiness.</>) },
  { que: "Can I use content from MuslimWisdom for educational purposes?", ans: (<>Yes, you are welcome to use content from <Link to="http://MuslimWisdom.net">Muslim Wisdom</Link> for educational purposes, ensuring that proper attribution is given to the original source and that you comply with copyright regulations. However, it is important to note that sharing your user details with others is prohibited (HARAM) and irreligious and goes against the principles of our platform and Islamic laws, as well as violates the fairness principles. Instead, we encourage individuals to support our platform by becoming members themselves, encouraging friends and families to become members, or gifting memberships to friends and family. This helps sustain our ongoing costs and ensures the continuation of our services.</>) },
  { que: "How frequently is MuslimWisdom updated?", ans: (<>MuslimWisdom is updated regularly on a daily basis with new articles, resources, and features to provide fresh and relevant content to our audience. Our dedicated content team, consisting of experts with seminary studies, works tirelessly to ensure a steady stream of updates. Our existing resources are sufficient to publish 60-140 new episodes per month, offering a diverse range of topics and perspectives, however, we are on the lookout to recruit more members for our content team. If you are interested in joining our content team and have a background in religious studies, please feel free to send your resume to <Link to="mailto:wisdomhub11@gmail.com">wisdomhub11@gmail.com</Link>. We welcome only passionate individuals to contribute to our platform and help enrich the learning experience for themselves and our users.</>) },
  { que: "Is MuslimWisdom accessible to non-Muslims?", ans: (<>Yes, <Link to="http://MuslimWisdom.net">Muslim Wisdom</Link> is designed to be accessible to people of all faiths and backgrounds who are interested in learning about Islam. We aim to promote understanding, tolerance, and dialogue among diverse communities. Additionally, MuslimWisdom features a section called "Featured content for non-Muslims," providing resources tailored to those seeking introductory or comparative knowledge about Islam. Furthermore, our scholarly AI-powered research tools, including WisdomGPT with full features of ChatGPT4, can be utilized by anyone for any purpose, religious or otherwise. (DLLof chatgpt is being added and is under development now)</>) },
  { que: "Can I ask questions or seek advice on MuslimWisdom?", ans: (<>While we don't offer personalized advice or counselling services, we encourage visitors to engage with our content and participate in discussions through comments and feedback. Our team is committed to addressing common questions and providing informative responses.</>) },
  {
    que: "Can I ask questions or seek advice on MuslimWisdom?", ans: (<><Typography variant="body2" className="mb-2 ff-lato">While we don't provide personalized advice or counselling services, we encourage visitors to engage with our content and participate in discussions through comments and feedback. Our team is dedicated to addressing common questions and providing informative responses to foster a deeper understanding of Islamic teachings and principles.
    </Typography>
      <Typography variant="body2" className="ff-lato">
        Moreover, we are excited to announce that in the coming few months, we will be introducing two specialized features: a Personalized Learning Path and a Personal Learning Coach. These features will offer tailored guidance and support to users seeking structured learning experiences. Stay tuned for updates on these exciting additions to MuslimWisdom</Typography>
    </>)
  },
]

function FAQs() {
  return (
    <Box id="FAQs">
      <section className="main-sec relative py-10">
        <div className="position-absolute top-0 bottom-0 w-100 h-100 video-cover-image cover-overlay">
          <img src={images?.defaultBanner} alt="banner-img" className="object-fit-cover w-100 h-100" />
        </div>
        <Container className="relative z-1 text-white">
          <Grid container className="h-full" spacing={1}>
            <Grid item xs={12}>
              <h1 className="lead-title">Frequently Asked Questions</h1>
            </Grid>
          </Grid>
        </Container>
      </section>

      <section className="py-10">
        <Container>
          <Grid container spacing={2} className="justify-center">
            {faqs.map((item, i) => (
              <Grid item xs={12} sm={10} md={8} key={`item-${i}`}>
                <Accordion className="shadow-md border-[1px] border-border">
                  <AccordionSummary
                    expandIcon={<icons.MuiDownArrow_1 className="text-4xl text-primary-light" />}
                    aria-controls="panel1-content"
                    id="panel1-header"
                  >
                    <Typography variant="h6" className="ff-lato text-[17px] font-medium text-primary-light">{item.que}</Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Typography variant="body2" className="ff-lato">{item.ans}</Typography>
                  </AccordionDetails>
                </Accordion>
              </Grid>
            ))
            }
          </Grid>
        </Container>
      </section>
    </Box>
  )
}

export default FAQs;