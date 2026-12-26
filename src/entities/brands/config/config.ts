import type { IConfig } from "regira_modules/vue/entities"
import Entity from "../data/Entity"

const api = "/brands"

const config: IConfig = {
    id: Entity.name,
    key: "Brand",
    requires: [],
    isComplex: true,

    routePrefix: "brands",
    baseQueryParams: {
        includes: [],
    },
    initialQuery: {},

    overviewTitle: "brands",
    detailsTitle: "brand",
    description: "brandsDescription",
    icon: "bi bi-building-fill-gear",

    defaultPageSize: 10,

    api, // the *Url settings default to it, searchUrl to api + "/search"
}

export default config
