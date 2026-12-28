self.__MIDDLEWARE_MATCHERS = [
  {
    "regexp": "^\\/visual-burguesinha(?:\\/(_next\\/data\\/[^/]{1,}))?\\/painel(?:\\/((?:[^\\/#\\?]+?)(?:\\/(?:[^\\/#\\?]+?))*))?(\\.json|\\.rsc|\\.segments\\/.+\\.segment\\.rsc)?[\\/#\\?]?$",
    "originalSource": "/painel/:path*"
  },
  {
    "regexp": "^\\/visual-burguesinha(?:\\/(_next\\/data\\/[^/]{1,}))?\\/minha-conta(?:\\/((?:[^\\/#\\?]+?)(?:\\/(?:[^\\/#\\?]+?))*))?(\\.json|\\.rsc|\\.segments\\/.+\\.segment\\.rsc)?[\\/#\\?]?$",
    "originalSource": "/minha-conta/:path*"
  }
];self.__MIDDLEWARE_MATCHERS_CB && self.__MIDDLEWARE_MATCHERS_CB()