import DashboardIcon from '@mui/icons-material/Dashboard'
import ColorLensIcon from '@mui/icons-material/ColorLens'
import TextFieldsIcon from '@mui/icons-material/TextFields'
import WidgetsIcon from '@mui/icons-material/Widgets'
import SmartButtonIcon from '@mui/icons-material/SmartButton'
import NotesIcon from '@mui/icons-material/Notes'
import PieChartIcon from '@mui/icons-material/PieChart'
import StarIcon from '@mui/icons-material/Star'
import NotificationsIcon from '@mui/icons-material/Notifications'
import CalculateIcon from '@mui/icons-material/Calculate'
import DescriptionIcon from '@mui/icons-material/Description'

const _nav = [
  {
    name: 'Dashboard',
    to: '/dashboard',
    icon: DashboardIcon,
    badge: {
      color: 'info',
      text: 'NEW',
    },
  },
  {
    title: 'Theme',
  },
  {
    name: 'Colors',
    to: '/theme/colors',
    icon: ColorLensIcon,
  },
  {
    name: 'Typography',
    to: '/theme/typography',
    icon: TextFieldsIcon,
  },
  {
    title: 'Components',
  },
  {
    name: 'Base',
    to: '/base',
    icon: WidgetsIcon,
    items: [
      { name: 'Accordion', to: '/base/accordion' },
      { name: 'Breadcrumb', to: '/base/breadcrumbs' },
      { name: 'Cards', to: '/base/cards' },
      { name: 'Carousel', to: '/base/carousels' },
      { name: 'Collapse', to: '/base/collapses' },
      { name: 'List group', to: '/base/list-groups' },
      { name: 'Navs & Tabs', to: '/base/navs' },
      { name: 'Pagination', to: '/base/paginations' },
      { name: 'Placeholders', to: '/base/placeholders' },
      { name: 'Popovers', to: '/base/popovers' },
      { name: 'Progress', to: '/base/progress' },
      { name: 'Spinners', to: '/base/spinners' },
      { name: 'Tables', to: '/base/tables' },
      { name: 'Tabs', to: '/base/tabs' },
      { name: 'Tooltips', to: '/base/tooltips' },
    ],
  },
  {
    name: 'Buttons',
    to: '/buttons',
    icon: SmartButtonIcon,
    items: [
      { name: 'Buttons', to: '/buttons/buttons' },
      { name: 'Button groups', to: '/buttons/button-groups' },
      { name: 'Dropdowns', to: '/buttons/dropdowns' },
    ],
  },
  {
    name: 'Forms',
    icon: NotesIcon,
    items: [
      { name: 'Checks & Radios', to: '/forms/checks-radios' },
      { name: 'Floating Labels', to: '/forms/floating-labels' },
      { name: 'Form Control', to: '/forms/form-control' },
      { name: 'Input Group', to: '/forms/input-group' },
      { name: 'Range', to: '/forms/range' },
      { name: 'Select', to: '/forms/select' },
      { name: 'Layout', to: '/forms/layout' },
      { name: 'Validation', to: '/forms/validation' },
    ],
  },
  {
    name: 'Charts',
    to: '/charts',
    icon: PieChartIcon,
  },
  {
    name: 'Icons',
    icon: StarIcon,
    items: [{ name: 'Material Icons', to: '/icons/material-icons' }],
  },
  {
    name: 'Notifications',
    icon: NotificationsIcon,
    items: [
      { name: 'Alerts', to: '/notifications/alerts' },
      { name: 'Badges', to: '/notifications/badges' },
      { name: 'Modal', to: '/notifications/modals' },
      { name: 'Toasts', to: '/notifications/toasts' },
    ],
  },
  {
    name: 'Widgets',
    to: '/widgets',
    icon: CalculateIcon,
    badge: {
      color: 'info',
      text: 'NEW',
    },
  },
  {
    title: 'Extras',
  },
  {
    name: 'Pages',
    icon: StarIcon,
    items: [
      { name: 'Login', to: '/login' },
      { name: 'Register', to: '/register' },
      { name: 'Error 404', to: '/404' },
      { name: 'Error 500', to: '/500' },
    ],
  },
  {
    name: 'Docs',
    href: 'https://mui.com/material-ui/getting-started/',
    icon: DescriptionIcon,
    external: true,
  },
]

export default _nav
