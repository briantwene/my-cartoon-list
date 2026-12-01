import PageContainer from "../../components/PageContainer";
import type { cartoonDetailsLoader } from "./catalogueLoaders";
import { useLoaderData } from "react-router";

function CartoonDetailsPage() {
  const cartoon = useLoaderData<typeof cartoonDetailsLoader>();

  return (
    <PageContainer>
      <section>
        {/* Header */}
        <h1>
          {cartoon.name} - {cartoon.year}
        </h1>
      </section>
      <section>
        <div>
          {/* Left panel */}
          <div>
            <img src={cartoon.posterUrl} alt="" />
          </div>
          <div>
            <button>Add to list</button>
          </div>
        </div>
        {/* Right panel - ratings description - tabbed items later */}
        <div>{cartoon.description}</div>
      </section>
    </PageContainer>
  );
}

export default CartoonDetailsPage;
