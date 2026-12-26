import type { IConfig } from "regira_modules/vue/entities"
import Entity from "../data/Entity"

const api = "/countries"

const config: IConfig = {
    id: Entity.name,
    key: "Country",
    isComplex: false,
    requires: ["Stakeholder"],

    routePrefix: "country",
    baseQueryParams: {
        //include: [],
    },
    initialQuery: {},
    nav: [],

    overviewTitle: "countries",
    detailsTitle: "country",
    icon: "bi bi-globe-americas",

    defaultPageSize: 10,

    api, // the *Url settings default to it, searchUrl to api + "/search"
}

export default config
