import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: '8088188f543a409cb7a0285899dff9e4'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '4652640a34414a51859a36495a58996b'
                    }
                }
                composite: [
                    {
                        table: 'sys_ux_lib_asset'
                        id: '07a4604512ac40e5b442aa7e7b729a64'
                        key: {
                            name: 'x_snc_army_portal/army-portal-home/army-portal-home'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '19884d3ef3f7425dbd0f1384ca755c49'
                        key: {
                            name: 'x_snc_army_portal/army-portal-home/army-portal-home.js.map'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '2169deed275e40ae808d380ba35f0f37'
                        key: {
                            application_file: '07a4604512ac40e5b442aa7e7b729a64'
                            source_artifact: 'ec43c0ec55174b2e89ee244ad11095b3'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '3d75104c261e45538bccc2cdbda2a4c7'
                        key: {
                            application_file: 'd5eba46300c344829faebd271d06924d'
                            source_artifact: 'f0f5c107825f4877bbec98231b5961d8'
                        }
                    },
                    {
                        table: 'sys_ui_page'
                        id: '3e92dd6385d24bfaa8c3d61e937c06cc'
                        key: {
                            endpoint: 'x_snc_army_portal_home.do'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '40f60a9236004dbd91c9c34c58e0b2af'
                        key: {
                            name: 'x_snc_army_portal/main'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '4d55aee84cd049649215108849636c31'
                        deleted: true
                        key: {
                            name: 'x_snc_army_portal/vendor-react-dom--e9f60e98'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '4e32f41e984640fab4b0f26e1d6258af'
                        key: {
                            application_file: '40f60a9236004dbd91c9c34c58e0b2af'
                            source_artifact: 'f0f5c107825f4877bbec98231b5961d8'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '9f6dddc2c5c74851927ae97961a6c80a'
                        key: {
                            application_file: '3e92dd6385d24bfaa8c3d61e937c06cc'
                            source_artifact: 'ec43c0ec55174b2e89ee244ad11095b3'
                        }
                    },
                    {
                        table: 'sys_ui_page'
                        id: 'a8dcc5ca05154478942da4611f4bd1df'
                        key: {
                            endpoint: 'x_snc_army_portal_incident_manager.do'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'c30871d5f5d04ae184dce7c89ed149ba'
                        deleted: true
                        key: {
                            application_file: '4d55aee84cd049649215108849636c31'
                            source_artifact: 'ec43c0ec55174b2e89ee244ad11095b3'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'c3a6d0e498714e759a675d8634d427ba'
                        key: {
                            application_file: '19884d3ef3f7425dbd0f1384ca755c49'
                            source_artifact: 'ec43c0ec55174b2e89ee244ad11095b3'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'c3f995e0fc794ca487fa13bf8df4f99a'
                        key: {
                            application_file: 'd5eba46300c344829faebd271d06924d'
                            source_artifact: 'ec43c0ec55174b2e89ee244ad11095b3'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: 'd5eba46300c344829faebd271d06924d'
                        key: {
                            name: 'x_snc_army_portal/vendor-react-dom--4cdffd9b'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'd6eb4a8a2dce40848e8e3964be72da8a'
                        key: {
                            application_file: 'd7473ef31f364e1b966051501258bc8e'
                            source_artifact: 'f0f5c107825f4877bbec98231b5961d8'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: 'd7473ef31f364e1b966051501258bc8e'
                        key: {
                            name: 'x_snc_army_portal/vendor-react-dom--4cdffd9b.js.map'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'e4b219f8bab548028844678537996bab'
                        key: {
                            application_file: 'a8dcc5ca05154478942da4611f4bd1df'
                            source_artifact: 'f0f5c107825f4877bbec98231b5961d8'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact'
                        id: 'ec43c0ec55174b2e89ee244ad11095b3'
                        key: {
                            name: 'x_snc_army_portal_home.do - BYOUI Files'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact'
                        id: 'f0f5c107825f4877bbec98231b5961d8'
                        key: {
                            name: 'x_snc_army_portal_incident_manager.do - BYOUI Files'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: 'f2af7e7de2ba4aa5ba18c5783c1d4824'
                        key: {
                            name: 'x_snc_army_portal/main.js.map'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'f923f08488a34b5dbdc6446c358250e3'
                        key: {
                            application_file: 'f2af7e7de2ba4aa5ba18c5783c1d4824'
                            source_artifact: 'f0f5c107825f4877bbec98231b5961d8'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'fd0f79455da949b0a9a87caf33c38b07'
                        deleted: true
                        key: {
                            application_file: 'ffb2fda5c5dc4d02999bdf21d8e61515'
                            source_artifact: 'ec43c0ec55174b2e89ee244ad11095b3'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'fe8e72d072c74b7f999ee73847322494'
                        key: {
                            application_file: 'd7473ef31f364e1b966051501258bc8e'
                            source_artifact: 'ec43c0ec55174b2e89ee244ad11095b3'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: 'ffb2fda5c5dc4d02999bdf21d8e61515'
                        deleted: true
                        key: {
                            name: 'x_snc_army_portal/vendor-react-dom--e9f60e98.js.map'
                        }
                    },
                ]
            }
        }
    }
}
