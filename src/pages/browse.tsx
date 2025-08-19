
import { ENDPOINT } from "../common/endpoints";
import ContentRow from "../components/content-rows";
import Banner from "../components/Banner";

export default function Browse() {
  return (
    <section className="absolute top-0 w-full">
      <Banner />

      <div className="container mx-auto px-4 mt-8">
        <ContentRow 
          endpoint={ENDPOINT.MOVIES_POPULAR()} 
          title="Popular on Netflix" 
        />
        <ContentRow 
          endpoint={ENDPOINT.MOVIES_TOP_RATED()} 
          title="Top Rated" 
        />
        <ContentRow 
          endpoint={ENDPOINT.MOVIES_NOW_PLAYING()} 
          title="New Releases" 
        />
      </div>
    </section>
  );
}