import { useEffect, useState } from "react";
import Searchbar from "../components/Searchbar";
import UserLayout from "../layouts/UserLayout";
import { instance } from "../utils/axiosInstance";
import { API_PATHS } from "../utils/apiPaths";
import LinksTable from "../components/LinksTable";

const Links = () => {
  const [links, setlinks] = useState([]);
  const [searchQuery, setsearchQuery] = useState("");

  useEffect(() => {
    const getLinks = async () => {
      const res = await instance.get(API_PATHS.LINK.GET_LINKS);
      setlinks(res.data.links);
    };
    getLinks();
  }, []);
  const filteredLinks = links?.filter(
    (item) =>
      item.originalLink.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.shortId.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <UserLayout title={"Links Page"}>
      <div className="mt-8">
        <div>
          <Searchbar
            searchQuery={searchQuery}
            setsearchQuery={setsearchQuery}
          />
        </div>
        <div className="mt-4">
          <LinksTable links={filteredLinks} />
        </div>
      </div>
    </UserLayout>
  );
};

export default Links;
