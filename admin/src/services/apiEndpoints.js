const API_ENDPOINTS = {
  AUTH: {
    LOGIN: "/auth/login",
  },

  TEMPLATE: {
    GET_ALL: "/templates",
    GET_ADMIN: "/templates/admin",
    CREATE: "/templates/admin",
    UPDATE: (id) => `/templates/admin/${id}`,
  },
};

export default API_ENDPOINTS;