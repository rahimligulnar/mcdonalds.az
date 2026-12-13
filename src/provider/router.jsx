import { createBrowserRouter } from 'react-router-dom'
import App from '../components/app'
import Main from '../components/Main'
import Menu from '../components/Menu'
import ProductDetail from '../components/ProductDetail'
import Contact from '../components/Contact'
import Error from '../components/Error'
import AboutFood from '../components/AboutFood'
import Locations from '../components/Locations'
import OpenDoors from '../components/OpenDoors'
import EvdeTek from '../components/EvdeTek'
import McDelivery from '../components/McDelivery'
import DownloadApp from '../components/DownloadApp'
import Subscribe from '../components/Subscribe'
import Careers from '../components/Careers'
import OurHistory from '../components/OurHistory'
import NewsNotifications from '../components/NewsNotifications'
import ValuesInAction from '../components/ValuesInAction'
import McDrive from '../components/McDrive'
import FreeWifi from '../components/FreeWifi'
import Questions from '../components/Questions'

const router = createBrowserRouter([
  {
    path: '/',
    Component: App,
    children: [
      { index: true, Component: Main },
      { path: '/questions', Component: Questions },
      { path: '/wifi', Component: FreeWifi },
      { path: '/mcdrive', Component: McDrive },
      { path: '/values-in-action', Component: ValuesInAction },
      { path: '/news-notifications', Component: NewsNotifications },
      { path: '/our-history', Component: OurHistory },
      { path: '/main', Component: Main },
      { path: '/menu', Component: Menu },
      { path: '/products/:id', Component: ProductDetail },
      { path: '/contact', Component: Contact },
      { path: '/about-our-food', Component: AboutFood },
      { path: '/restaurant-locations', Component: Locations },
      { path: '/open-doors', Component: OpenDoors },
      { path: '/evde-tek', Component: EvdeTek },
      { path: '/news-notifications/60', Component: EvdeTek },
      { path: '/mcdelivery', Component: McDelivery },
      { path: '/download-app', Component: DownloadApp },
      { path: '/subscribe', Component: Subscribe },
      { path: '/careers', Component: Careers },
      { path: '*', Component: Error },
    ],
  },
])

export default router