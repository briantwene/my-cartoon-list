import { Link, useFetcher, useLoaderData } from "react-router";
import type { myListLoader } from "./watchlistLoaders";
import PageContainer from "../../components/PageContainer";
import WatchlistItemRow from "./components/WatchlistItemRow";
import type { WatchlistItem } from "./watchlist.types";
import { useEffect, useRef, useState } from "react";
import { watchStatusLabels } from "./WatchStatusLabels";
import type { deleteItemAction, updateItemAction } from "./watchlistActions";
import { toast } from "sonner";

function MyListPage() {
  const items = useLoaderData<typeof myListLoader>();
  const [editingItem, setEditingItem] = useState<WatchlistItem | null>(null);
  const [deletingItem, setDeletingItem] = useState<WatchlistItem | null>(null);
  const updateModalRef = useRef<HTMLDialogElement>(null);
  const updateFormRef = useRef<HTMLFormElement>(null);
  const updateFetcher = useFetcher<typeof updateItemAction>();
  const deleteFetcher = useFetcher<typeof deleteItemAction>();

  const { reset: resetUpdateFetcher } = updateFetcher;
  const { reset: resetDeleteFetcher } = deleteFetcher;

  const deleteFormRef = useRef<HTMLFormElement>(null);
  const deleteModalRef = useRef<HTMLDialogElement>(null);

  const openEditModal = (item: WatchlistItem) => {
    setEditingItem(item);
    updateModalRef.current?.showModal();
  };

  const openDeleteModal = (item: WatchlistItem) => {
    setDeletingItem(item);
    deleteModalRef.current?.showModal();
  };

  const closeDeleteModal = () => {
    deleteModalRef.current?.close();
  };

  const closeUpdateModal = () => {
    updateModalRef.current?.close();
  };

  const isSaving = updateFetcher.state != "idle";
  const isDeleting = deleteFetcher.state != "idle";

  useEffect(() => {
    if (updateFetcher.state === "idle" && updateFetcher.data?.success) {
      updateModalRef.current?.close();
      updateFormRef.current?.reset();
      toast.success(`Updated ${editingItem?.cartoonName} in your list.`);
      resetUpdateFetcher();
    }

    if (deleteFetcher.state === "idle" && deleteFetcher.data?.success) {
      deleteModalRef.current?.close();
      deleteFormRef.current?.reset();
      toast.success(`Removed ${deletingItem?.cartoonName} from your list.`);
      resetDeleteFetcher();
    }
  }, [
    updateFetcher.state,
    updateFetcher.data,
    deleteFetcher.state,
    deleteFetcher.data,
    resetDeleteFetcher,
    resetUpdateFetcher,
    editingItem?.cartoonName,
    deletingItem?.cartoonName
  ]);

  return (
    <PageContainer>
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold">My List</h1>
        <p className="text-base-content/70">
          Keep track of the animated series you're watching
        </p>
      </header>

      {items.length === 0 ? (
        <div className="text-center py-12">
          <h2 className="text-xl font-semibold">Your list is empty</h2>
          <p className="text-base-content/70 mt-2">
            Start exploring and add some animated series to your list.
          </p>
          <Link to="/search" className="btn btn-primary mt-4">
            Browse catalogue
          </Link>
        </div>
      ) : (
        <ul className="list">
          {items.map((item) => (
            <WatchlistItemRow
              key={item.cartoonId}
              item={item}
              onEdit={() => openEditModal(item)}
              onDelete={() => openDeleteModal(item)}
            />
          ))}
        </ul>
      )}

      <dialog
        ref={deleteModalRef}
        onClose={() => {
          deleteFormRef.current?.reset();
          deleteFetcher.reset();
        }}
        className="modal modal-bottom sm:modal-middle"
      >
        <div className="modal-box flex flex-col gap-2">
          <p>
            Are you sure you want to remove <b>{deletingItem?.cartoonName}</b>?
          </p>
          {deleteFetcher.data?.success === false &&
            deleteFetcher.data.errorType === "submission" && (
              <p className="text-error text-sm">{deleteFetcher.data.submissionError}</p>
            )}
          <div className="modal-action">
            <button
              className="btn"
              onClick={closeDeleteModal}
              disabled={isDeleting}
            >
              Cancel
            </button>
            <deleteFetcher.Form
              key={deletingItem?.cartoonId}
              ref={deleteFormRef}
              method="DELETE"
              action={`/my-list/${deletingItem?.cartoonId}/delete`}
            >
              <button
                disabled={isDeleting}
                className="btn btn-error"
                type="submit"
              >
                {isDeleting ? "Removing..." : "Remove"}
              </button>
            </deleteFetcher.Form>
          </div>
        </div>
      </dialog>
      <dialog
        ref={updateModalRef}
        className="modal modal-bottom sm:modal-middle"
        onClose={() => {
          updateFormRef.current?.reset();
          updateFetcher.reset();
        }}
      >
        <div className="modal-box flex flex-col gap-2">
          <h2 className="text-xl font-semibold">Edit Cartoon</h2>

          <updateFetcher.Form
            className="flex flex-col gap-2"
            ref={updateFormRef}
            key={editingItem?.cartoonId}
            method="patch"
            action={`/my-list/${editingItem?.cartoonId}/update`}
          >
            <fieldset className="fieldset">
              <label className="label">Name</label>
              <div className="font-semibold">{editingItem?.cartoonName}</div>
            </fieldset>

            <fieldset className="fieldset">
              <label htmlFor="status" className="label">
                Watch status
              </label>
              <select
                id="status"
                name="status"
                className="select w-full"
                defaultValue={editingItem?.status}
              >
                {Object.entries(watchStatusLabels).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
              {updateFetcher.data?.success === false &&
                updateFetcher.data.errorType === "validation" && (
                  <p className="text-error text-sm">
                    {updateFetcher.data.fieldErrors.status}
                  </p>
                )}
            </fieldset>

            <fieldset className="fieldset">
              <label htmlFor="rating" className="label">
                Rating
              </label>
              <input
                type="number"
                id="rating"
                name="rating"
                className="input w-full"
                max={10}
                min={1}
                defaultValue={editingItem?.rating ?? ""}
              />
              {updateFetcher.data?.success === false &&
                updateFetcher.data.errorType === "validation" && (
                  <p className="text-error text-sm">
                    {updateFetcher.data.fieldErrors.rating}
                  </p>
                )}
            </fieldset>

            <fieldset className="fieldset">
              <label htmlFor="nostalgiaRating" className="label">
                Nostalgia Rating
              </label>
              <input
                type="number"
                id="nostalgiaRating"
                name="nostalgiaRating"
                className="input w-full"
                max={10}
                min={1}
                defaultValue={editingItem?.nostalgiaRating ?? ""}
              />
              {updateFetcher.data?.success === false &&
                updateFetcher.data.errorType === "validation" && (
                  <p className="text-error text-sm">
                    {updateFetcher.data.fieldErrors.nostalgiaRating}
                  </p>
                )}
            </fieldset>

            <fieldset className="fieldset">
              <label htmlFor="notes" className="label">
                Notes
              </label>
              <textarea
                id="notes"
                name="notes"
                className="textarea w-full"
                defaultValue={editingItem?.notes ?? ""}
              />

              {updateFetcher.data?.success === false &&
                updateFetcher.data.errorType === "validation" && (
                  <p className="text-error text-sm">
                    {updateFetcher.data.fieldErrors.notes}
                  </p>
                )}
            </fieldset>

            {updateFetcher.data?.success === false &&
              updateFetcher.data.errorType === "submission" && (
                <p className="text-error text-sm">
                  {updateFetcher.data.submissionError}
                </p>
              )}

            <div className="modal-action">
              <button
                disabled={isSaving}
                type="button"
                className="btn"
                onClick={closeUpdateModal}
              >
                Cancel
              </button>
              <button
                disabled={isSaving}
                type="submit"
                className="btn btn-primary"
              >
                {updateFetcher.state != "idle" ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </updateFetcher.Form>
        </div>
      </dialog>
    </PageContainer>
  );
}

export default MyListPage;
