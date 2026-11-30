
export const PHOTOGRAPHY_QUERY = `
  *[_id == $id][0] {
    _id,
    _type,
    _rev,
    _updatedAt,
    hero[] {
      _key,
      alt,
      "url": asset->url
    },
    archive[] {
      _key,
      alt,
      "url": asset->url
    }
  }
`;

export const DOCUMENTS_QUERY = `
  *[!(_type in ["sanity.imageAsset", "sanity.fileAsset"])] {
    _id,
    _type,
    _updatedAt
  }
`;
