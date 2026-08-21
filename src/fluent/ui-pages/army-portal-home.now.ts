import '@servicenow/sdk/global'
import { UiPage } from '@servicenow/sdk/core'
import armyPortalHomePage from '../../client/army-portal-home/index.html'

UiPage({
    $id: Now.ID['army-portal-home-page'],
    endpoint: 'x_snc_army_portal_home.do',
    description: 'Army Portal Home Page',
    category: 'general',
    html: armyPortalHomePage,
    direct: true,
})
