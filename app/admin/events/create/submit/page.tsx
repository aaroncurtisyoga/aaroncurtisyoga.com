"use client";

import { FC, FormEvent, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import Link from "next/link";
import { useFormContext } from "react-hook-form";
import { createEvent } from "@/app/_lib/actions/event.actions";
import { CreateEventData } from "@/app/_lib/types/event";
import {
  EventFormValues,
  useEventFormContext,
} from "@/app/admin/events/_components/EventForm/EventFormProvider";
import EventFormWrapper from "@/app/admin/events/_components/EventForm/EventFormWrapper";
import EventCard from "@/app/(root)/_components/EventCard";
import { EventWithLocationAndCategory } from "@/app/_lib/types";
import { getAllCategories } from "@/app/_lib/actions/category.actions";

const SubmitStep: FC = () => {
  const router = useRouter();
  const { getValues, reset } = useFormContext<EventFormValues>();
  const { clearFormData } = useEventFormContext();
  // Preview only: the names behind the category ids picked in step one.
  const [pickedCategories, setPickedCategories] = useState<
    { id: string; name: string }[]
  >([]);
  const [submitError, setSubmitError] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const fetchPickedCategories = async () => {
      const ids = getValues().categories ?? [];
      if (ids.length === 0) return;
      try {
        const categories = await getAllCategories();
        setPickedCategories(
          (categories ?? []).filter((category) => ids.includes(category.id)),
        );
      } catch (error) {
        console.error("Failed to fetch categories:", error);
      }
    };
    fetchPickedCategories();
  }, [getValues]);

  async function createNewEvent() {
    const formValues = getValues();
    setSubmitError("");
    setIsSubmitting(true);

    try {
      // Validate required fields
      if (!formValues.location || !formValues.location.placeId) {
        setSubmitError("Please select a valid location from the dropdown");
        setIsSubmitting(false);
        return;
      }

      if (!formValues.title) {
        setSubmitError("Please enter a title");
        setIsSubmitting(false);
        return;
      }

      if (!formValues.categories?.length) {
        setSubmitError("Please select at least one category");
        setIsSubmitting(false);
        return;
      }

      console.log("Form values:", formValues);
      console.log("Location details:", formValues.location);
      console.log("Location placeId:", formValues.location?.placeId);

      // Convert Date objects to ISO strings for serialization
      const eventData: CreateEventData = {
        title: formValues.title,
        startDateTime:
          formValues.startDateTime instanceof Date
            ? formValues.startDateTime.toISOString()
            : formValues.startDateTime,
        endDateTime:
          formValues.endDateTime instanceof Date
            ? formValues.endDateTime.toISOString()
            : formValues.endDateTime,
        price: formValues.price || "0",
        isFree: formValues.isFree ?? false,
        categories: formValues.categories,
        location: {
          name: formValues.location.name ?? "",
          formattedAddress: formValues.location.formattedAddress ?? "",
          placeId: formValues.location.placeId,
          lat: formValues.location.lat,
          lng: formValues.location.lng,
        },
        description: formValues.description || "",
        maxAttendees: formValues.maxAttendees || undefined,
        imageUrl: formValues.imageUrl || "",
        isHostedExternally: formValues.isHostedExternally || false,
        externalRegistrationUrl:
          formValues.externalRegistrationUrl || undefined,
      };

      console.log("Event data being sent:", eventData);

      const newEvent = await createEvent({
        event: eventData,
        path: "/events",
      });

      console.log("Create event response:", newEvent);

      if (newEvent) {
        clearFormData(); // Clear stored form data
        reset(); // Clear form state
        router.push(`/admin/events`);
      } else {
        setSubmitError("Failed to create event - no response from server");
      }
    } catch (error) {
      console.error("Error creating event:", error);
      setSubmitError(
        `Error creating event: ${error instanceof Error ? error.message : "Unknown error"}`,
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    await createNewEvent();
  };

  const handleCancel = () => {
    clearFormData(); // Clear stored form data
    reset(); // Clear form state
    router.push("/admin/events"); // Go back to events list
  };

  const formValues = getValues();

  // Transform form values to match EventCard expected format
  const eventPreview: EventWithLocationAndCategory = {
    id: "preview",
    title: formValues.title || "",
    description: formValues.description || "",
    imageUrl: formValues.imageUrl || "/assets/images/handstand_desktop.jpeg",
    startDateTime: formValues.startDateTime
      ? formValues.startDateTime instanceof Date
        ? formValues.startDateTime
        : new Date(formValues.startDateTime)
      : new Date(),
    endDateTime: formValues.endDateTime
      ? formValues.endDateTime instanceof Date
        ? formValues.endDateTime
        : new Date(formValues.endDateTime)
      : new Date(),
    price: formValues.price || "0",
    isFree: formValues.isFree === true,
    isFeatured: false,
    isHostedExternally: formValues.isHostedExternally || false,
    externalRegistrationUrl: formValues.externalRegistrationUrl || null,
    maxAttendees: formValues.maxAttendees || null,
    isActive: true,
    createdAt: new Date(),
    categoryId: null,
    locationId: "",
    isExternal: false,
    sourceType: null,
    sourceId: null,
    externalUrl: null,
    lastSynced: null,
    googleEventId: null,
    googleEventLink: null,
    categories: pickedCategories,
    location: {
      id: "preview-location",
      name:
        formValues.location?.name ||
        (formValues.location?.formattedAddress
          ? formValues.location.formattedAddress.split(",")[0]
          : "No location selected"),
      formattedAddress: formValues.location?.formattedAddress || "",
      lat: formValues.location?.lat || null,
      lng: formValues.location?.lng || null,
      placeId: formValues.location?.placeId || null,
    },
  };

  return (
    <section className="wrapper">
      <h1 className="font-display text-2xl uppercase text-foreground">
        Review Event
      </h1>

      {/* Display event preview using actual EventCard */}
      <div className="my-6">
        <p className="text-sm text-muted-foreground mb-4">
          This is how your event will appear to students:
        </p>
        <div className="max-w-full">
          <EventCard event={eventPreview} />
        </div>
      </div>

      <form onSubmit={onSubmit}>
        {submitError && (
          <div className="mb-4 p-3 bg-danger-50 border border-danger-200 rounded-lg">
            <p className="text-destructive text-sm font-medium">
              {submitError}
            </p>
          </div>
        )}

        <div className="flex justify-between mt-5">
          <div className="flex gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={handleCancel}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button type="button" asChild disabled={isSubmitting}>
              <Link href="/admin/events/create/details">Previous</Link>
            </Button>
          </div>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting && <Loader2 className="animate-spin" size={16} />}
            {isSubmitting ? "Creating Event..." : "Create Event"}
          </Button>
        </div>
      </form>
    </section>
  );
};

const CreateEventFormSubmit: FC = () => {
  return (
    <EventFormWrapper mode="create">
      <SubmitStep />
    </EventFormWrapper>
  );
};

export default CreateEventFormSubmit;
