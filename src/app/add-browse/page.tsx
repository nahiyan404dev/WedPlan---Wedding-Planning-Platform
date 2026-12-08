"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  ChevronDown,
  Copy,
  Image as ImageIcon,
  Plus,
  RotateCcw,
  Save,
  Sparkles,
  Star,
  Tag,
  X,
} from "lucide-react";

import { Bloom } from "@/components/HeroDecor";

type ServiceStatus = "Approved" | "Pending" | "Rejected";
type AvailabilityStatus = "Available" | "Booked" | "Unavailable";
type IndoorOutdoor = "Indoor" | "Outdoor" | "Indoor & Outdoor";

type ServiceForm = {
  vendorId: string;
  serviceName: string;
  category: string;
  description: string;
  serviceImage: string;
  price: string;
  priceUnit: string;
  location: string;
  rating: string;
  reviewCount: string;
  status: ServiceStatus;
  availabilityStatus: AvailabilityStatus;
  isActive: boolean;
};

type VenueDetails = {
  hallName: string;
  hallType: string;
  guestCapacity: string;
  numberOfHalls: string;
  parkingAvailable: boolean;
  cateringAvailable: boolean;
  indoorOutdoor: IndoorOutdoor;
};

const SAMPLE_FORM: ServiceForm = {
  vendorId: "vendor_001",
  serviceName: "Rosewood Convention Hall",
  category: "Wedding Venues",
  description:
    "A premium wedding convention hall for elegant celebrations and receptions.",
  serviceImage: "/images/rosewood-hall.jpg",
  price: "80000",
  priceUnit: "per event",
  location: "Gulshan, Dhaka, Bangladesh",
  rating: "4.9",
  reviewCount: "142",
  status: "Approved",
  availabilityStatus: "Available",
  isActive: true,
};

const SAMPLE_IMAGES = [
  "/images/hall-interior.jpg",
  "/images/hall-stage.jpg",
  "/images/hall-dining.jpg",
];

const SAMPLE_TAGS = ["Luxury", "Modern", "Elegant"];

const SAMPLE_FEATURES = [
  "Air Conditioning",
  "Parking",
  "Catering",
  "Stage Decoration",
  "Sound System",
];

const SAMPLE_VENUE: VenueDetails = {
  hallName: "Rosewood Grand Ballroom",
  hallType: "Convention Hall",
  guestCapacity: "1000",
  numberOfHalls: "3",
  parkingAvailable: true,
  cateringAvailable: true,
  indoorOutdoor: "Indoor",
};

const SAMPLE_CREATED_AT = "2026-12-08T00:00:00.000Z";

const categories = [
  "Wedding Venues",
  "Photography",
  "Videography",
  "Catering",
  "Decoration",
  "Makeup & Beauty",
  "Music & DJ",
  "Wedding Dress",
  "Invitation Cards",
  "Transportation",
];

const priceUnits = [
  "per event",
  "per day",
  "per hour",
  "per person",
  "per package",
];

const fieldClass =
  "h-11 w-full rounded-sm border border-line bg-field px-3 text-sm text-ink outline-none transition-colors placeholder:text-placeholder focus:border-blush";

function Field({
  label,
  htmlFor,
  hint,
  children,
  className = "",
}: {
  label: string;
  htmlFor: string;
  hint?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label
        htmlFor={htmlFor}
        className="text-[0.68rem] font-medium tracking-[0.2em] text-faint uppercase"
      >
        {label}
      </label>
      <div className="mt-2">{children}</div>
      {hint ? <p className="mt-1.5 text-[0.7rem] text-faint">{hint}</p> : null}
    </div>
  );
}

function Select({
  id,
  value,
  onChange,
  children,
}: {
  id: string;
  value: string;
  onChange: (value: string) => void;
  children: ReactNode;
}) {
  return (
    <div className="relative">
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={`${fieldClass} cursor-pointer appearance-none pr-9`}
      >
        {children}
      </select>
      <ChevronDown
        size={15}
        strokeWidth={1.6}
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-faint"
      />
    </div>
  );
}

function Section({
  step,
  title,
  subtitle,
  children,
}: {
  step: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
}) {
  return (
    <section className="border-t border-line pt-8 first:border-t-0 first:pt-0">
      <div className="flex items-start gap-3">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-blush/60 font-serif text-xs text-blush-strong">
          {step}
        </span>
        <div>
          <h2 className="font-serif text-lg text-ink">{title}</h2>
          {subtitle ? <p className="text-xs text-faint">{subtitle}</p> : null}
        </div>
      </div>
      <div className="mt-5">{children}</div>
    </section>
  );
}

export default function AddBrowsePage() {
  const [form, setForm] = useState<ServiceForm>(SAMPLE_FORM);
  const [images, setImages] = useState<string[]>(SAMPLE_IMAGES);
  const [tags, setTags] = useState<string[]>(SAMPLE_TAGS);
  const [tagDraft, setTagDraft] = useState("");
  const [features, setFeatures] = useState<string[]>(SAMPLE_FEATURES);
  const [venue, setVenue] = useState<VenueDetails>(SAMPLE_VENUE);
  const [createdAt, setCreatedAt] = useState(SAMPLE_CREATED_AT);
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);

  function update<K extends keyof ServiceForm>(key: K, value: ServiceForm[K]) {
    setSaved(false);
    setForm((current) => ({ ...current, [key]: value }));
  }

  function updateVenue<K extends keyof VenueDetails>(
    key: K,
    value: VenueDetails[K],
  ) {
    setSaved(false);
    setVenue((current) => ({ ...current, [key]: value }));
  }

  function addTag() {
    const value = tagDraft.trim();
    if (!value) return;
    setSaved(false);
    setTags((current) =>
      current.includes(value) ? current : [...current, value],
    );
    setTagDraft("");
  }

  function removeTag(tag: string) {
    setSaved(false);
    setTags((current) => current.filter((item) => item !== tag));
  }

  function updateImage(index: number, value: string) {
    setSaved(false);
    setImages((current) =>
      current.map((image, itemIndex) => (itemIndex === index ? value : image)),
    );
  }

  function addImage() {
    setSaved(false);
    setImages((current) => [...current, ""]);
  }

  function removeImage(index: number) {
    setSaved(false);
    setImages((current) =>
      current.filter((_, itemIndex) => itemIndex !== index),
    );
  }

  function updateFeature(index: number, value: string) {
    setSaved(false);
    setFeatures((current) =>
      current.map((feature, itemIndex) =>
        itemIndex === index ? value : feature,
      ),
    );
  }

  function addFeature() {
    setSaved(false);
    setFeatures((current) => [...current, ""]);
  }

  function removeFeature(index: number) {
    setSaved(false);
    setFeatures((current) =>
      current.filter((_, itemIndex) => itemIndex !== index),
    );
  }

  function resetForm() {
    setForm(SAMPLE_FORM);
    setImages(SAMPLE_IMAGES);
    setTags(SAMPLE_TAGS);
    setTagDraft("");
    setFeatures(SAMPLE_FEATURES);
    setVenue(SAMPLE_VENUE);
    setCreatedAt(SAMPLE_CREATED_AT);
    setSaved(false);
    setCopied(false);
  }

  const payload = {
    vendorId: form.vendorId.trim(),
    serviceName: form.serviceName.trim(),
    category: form.category,
    description: form.description.trim(),

    serviceImage: form.serviceImage.trim(),
    images: images.map((image) => image.trim()).filter(Boolean),

    price: Number(form.price) || 0,
    priceUnit: form.priceUnit,
    location: form.location.trim(),

    rating: Number(form.rating) || 0,
    reviewCount: Number(form.reviewCount) || 0,

    status: form.status,
    availabilityStatus: form.availabilityStatus,
    isActive: form.isActive,

    tags,

    features: features.map((feature) => feature.trim()).filter(Boolean),

    venueDetails: {
      hallName: venue.hallName.trim(),
      hallType: venue.hallType.trim(),
      guestCapacity: Number(venue.guestCapacity) || 0,
      numberOfHalls: Number(venue.numberOfHalls) || 0,
      parkingAvailable: venue.parkingAvailable,
      cateringAvailable: venue.cateringAvailable,
      indoorOutdoor: venue.indoorOutdoor,
    },

    createdAt,
  };

  const json = JSON.stringify(payload, null, 2);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setCreatedAt(new Date().toISOString());
    setSaved(true);
  }

  async function copyJson() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(json);
      } else {
        const area = document.createElement("textarea");
        area.value = json;
        document.body.appendChild(area);
        area.select();
        document.execCommand("copy");
        area.remove();
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <main className="bg-[#f2d9da] px-3 py-3 sm:px-6 sm:py-6 lg:px-9 lg:py-8 dark:bg-[#1a1114]">
      <div className="relative overflow-hidden rounded-sm bg-[#fffdfb] shadow-[0_24px_70px_-45px_rgba(107,45,60,0.45)] dark:bg-[#181113] dark:shadow-black/40">
         

        <div className="relative z-10 px-4 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-12">
          <header className="flex flex-wrap items-start justify-between gap-5">
            <div className="max-w-2xl">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-xs text-subtle transition-colors hover:text-blush-strong dark:hover:text-blush"
              >
                <ArrowLeft size={14} strokeWidth={1.6} />
                Back to home
              </Link>

              <p className="mt-5 inline-flex items-center gap-2 text-[0.65rem] tracking-[0.28em] text-faint uppercase">
                <Sparkles size={12} className="text-blush-strong" />
                Vendor service
              </p>

              <h1 className="mt-3 font-serif text-3xl text-ink sm:text-4xl">
                Add a browse service
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-subtle">
                Fill in the details below and save. The payload on the right
                follows the WedPlan service format exactly, matching the
                provided sample.
              </p>
            </div>

            <button
              type="button"
              onClick={resetForm}
              className="inline-flex items-center gap-1.5 border border-line-strong px-3.5 py-2 text-xs text-subtle transition-colors hover:border-blush hover:bg-blush-light hover:text-plum"
            >
              <RotateCcw size={13} strokeWidth={1.7} />
              Reset sample
            </button>
          </header>

          <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:items-start">
            <form onSubmit={handleSubmit} className="space-y-8">
              {saved ? (
                <div
                  role="status"
                  className="flex items-start gap-3 rounded-sm border border-blush/50 bg-blush-light px-4 py-3 text-sm text-plum"
                >
                  <Check
                    size={16}
                    strokeWidth={1.8}
                    className="mt-0.5 shrink-0"
                  />
                  <p>
                    Service saved — the JSON payload is ready in the preview
                    panel.
                  </p>
                </div>
              ) : null}

              <Section
                step="01"
                title="Service details"
                subtitle="Identity and description shown in the browse listing."
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Vendor ID" htmlFor="vendorId">
                    <input
                      id="vendorId"
                      value={form.vendorId}
                      onChange={(event) =>
                        update("vendorId", event.target.value)
                      }
                      placeholder="vendor_001"
                      className={fieldClass}
                    />
                  </Field>

                  <Field label="Category" htmlFor="category">
                    <Select
                      id="category"
                      value={form.category}
                      onChange={(value) => update("category", value)}
                    >
                      {categories.map((category) => (
                        <option key={category} value={category}>
                          {category}
                        </option>
                      ))}
                    </Select>
                  </Field>

                  <Field
                    label="Service name"
                    htmlFor="serviceName"
                    className="sm:col-span-2"
                  >
                    <input
                      id="serviceName"
                      value={form.serviceName}
                      onChange={(event) =>
                        update("serviceName", event.target.value)
                      }
                      placeholder="Rosewood Convention Hall"
                      className={fieldClass}
                    />
                  </Field>

                  <Field
                    label="Description"
                    htmlFor="description"
                    className="sm:col-span-2"
                  >
                    <textarea
                      id="description"
                      value={form.description}
                      onChange={(event) =>
                        update("description", event.target.value)
                      }
                      rows={4}
                      placeholder="A premium wedding convention hall for elegant celebrations and receptions."
                      className={`${fieldClass} h-auto min-h-24 resize-y py-3 leading-relaxed`}
                    />
                  </Field>
                </div>
              </Section>

              <Section
                step="02"
                title="Media"
                subtitle="Main cover image and the gallery shown on the service page."
              >
                <div className="space-y-5">
                  <Field
                    label="Service image"
                    htmlFor="serviceImage"
                    hint="Path or URL for the listing cover image."
                  >
                    <div className="relative">
                      <ImageIcon
                        size={15}
                        strokeWidth={1.6}
                        aria-hidden="true"
                        className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-blush-strong"
                      />
                      <input
                        id="serviceImage"
                        value={form.serviceImage}
                        onChange={(event) =>
                          update("serviceImage", event.target.value)
                        }
                        placeholder="/images/rosewood-hall.jpg"
                        className={`${fieldClass} pl-9`}
                      />
                    </div>
                  </Field>

                  <div>
                    <span className="text-[0.68rem] font-medium tracking-[0.2em] text-faint uppercase">
                      Gallery images
                    </span>

                    <div className="mt-2 space-y-2">
                      {images.length === 0 ? (
                        <p className="rounded-sm border border-dashed border-line-strong px-3 py-3 text-xs text-faint">
                          No gallery images yet.
                        </p>
                      ) : null}

                      {images.map((image, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <input
                            value={image}
                            onChange={(event) =>
                              updateImage(index, event.target.value)
                            }
                            aria-label={`Gallery image ${index + 1}`}
                            placeholder="/images/hall-interior.jpg"
                            className={fieldClass}
                          />
                          <button
                            type="button"
                            onClick={() => removeImage(index)}
                            aria-label={`Remove gallery image ${index + 1}`}
                            className="flex h-11 w-11 shrink-0 items-center justify-center border border-line-strong text-faint transition-colors hover:border-blush hover:text-blush-strong"
                          >
                            <X size={16} strokeWidth={1.7} />
                          </button>
                        </div>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={addImage}
                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-blush-strong transition-colors hover:text-plum"
                    >
                      <Plus size={14} strokeWidth={1.8} />
                      Add image
                    </button>
                  </div>
                </div>
              </Section>

              <Section
                step="03"
                title="Pricing, location & reviews"
                subtitle="How the service is priced and rated by couples."
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Price" htmlFor="price">
                    <input
                      id="price"
                      type="number"
                      min={0}
                      step={1}
                      value={form.price}
                      onChange={(event) => update("price", event.target.value)}
                      placeholder="80000"
                      className={fieldClass}
                    />
                  </Field>

                  <Field label="Price unit" htmlFor="priceUnit">
                    <Select
                      id="priceUnit"
                      value={form.priceUnit}
                      onChange={(value) => update("priceUnit", value)}
                    >
                      {priceUnits.map((unit) => (
                        <option key={unit} value={unit}>
                          {unit}
                        </option>
                      ))}
                    </Select>
                  </Field>

                  <Field
                    label="Location"
                    htmlFor="location"
                    className="sm:col-span-2"
                  >
                    <input
                      id="location"
                      value={form.location}
                      onChange={(event) =>
                        update("location", event.target.value)
                      }
                      placeholder="Gulshan, Dhaka, Bangladesh"
                      className={fieldClass}
                    />
                  </Field>

                  <Field label="Rating" htmlFor="rating" hint="Between 0 and 5.">
                    <div className="relative">
                      <Star
                        size={15}
                        strokeWidth={1.6}
                        aria-hidden="true"
                        className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-blush-strong"
                      />
                      <input
                        id="rating"
                        type="number"
                        min={0}
                        max={5}
                        step={0.1}
                        value={form.rating}
                        onChange={(event) =>
                          update("rating", event.target.value)
                        }
                        placeholder="4.9"
                        className={`${fieldClass} pl-9`}
                      />
                    </div>
                  </Field>

                  <Field label="Review count" htmlFor="reviewCount">
                    <input
                      id="reviewCount"
                      type="number"
                      min={0}
                      step={1}
                      value={form.reviewCount}
                      onChange={(event) =>
                        update("reviewCount", event.target.value)
                      }
                      placeholder="142"
                      className={fieldClass}
                    />
                  </Field>
                </div>
              </Section>

              <Section
                step="04"
                title="Status & availability"
                subtitle="Moderation state and whether couples can book it now."
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Status" htmlFor="status">
                    <Select
                      id="status"
                      value={form.status}
                      onChange={(value) =>
                        update("status", value as ServiceStatus)
                      }
                    >
                      <option value="Approved">Approved</option>
                      <option value="Pending">Pending</option>
                      <option value="Rejected">Rejected</option>
                    </Select>
                  </Field>

                  <Field
                    label="Availability status"
                    htmlFor="availabilityStatus"
                  >
                    <Select
                      id="availabilityStatus"
                      value={form.availabilityStatus}
                      onChange={(value) =>
                        update("availabilityStatus", value as AvailabilityStatus)
                      }
                    >
                      <option value="Available">Available</option>
                      <option value="Booked">Booked</option>
                      <option value="Unavailable">Unavailable</option>
                    </Select>
                  </Field>

                  <label
                    htmlFor="isActive"
                    className="flex cursor-pointer items-center justify-between gap-3 rounded-sm border border-line bg-field px-3 py-3 sm:col-span-2"
                  >
                    <span>
                      <span className="block text-sm text-ink">
                        Active listing
                      </span>
                      <span className="block text-[0.7rem] text-faint">
                        Inactive services stay hidden from couples.
                      </span>
                    </span>
                    <input
                      id="isActive"
                      type="checkbox"
                      checked={form.isActive}
                      onChange={(event) =>
                        update("isActive", event.target.checked)
                      }
                      className="h-4 w-4 shrink-0 accent-blush"
                    />
                  </label>

                  <Field
                    label="Created at"
                    htmlFor="createdAt"
                    hint="Generated automatically when you save."
                    className="sm:col-span-2"
                  >
                    <input
                      id="createdAt"
                      readOnly
                      value={createdAt}
                      className={`${fieldClass} cursor-default font-mono text-xs text-subtle`}
                    />
                  </Field>
                </div>
              </Section>

              <Section
                step="05"
                title="Tags"
                subtitle="Short highlights used for filtering and search."
              >
                <div className="flex flex-wrap gap-2">
                  {tags.length === 0 ? (
                    <span className="text-xs text-faint">No tags yet.</span>
                  ) : null}

                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1.5 rounded-full border border-blush/40 bg-blush-light px-3 py-1 text-xs text-plum"
                    >
                      <Tag size={11} strokeWidth={1.7} aria-hidden="true" />
                      {tag}
                      <button
                        type="button"
                        onClick={() => removeTag(tag)}
                        aria-label={`Remove ${tag}`}
                        className="text-blush-strong transition-colors hover:text-plum"
                      >
                        <X size={12} strokeWidth={2} />
                      </button>
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex gap-2">
                  <input
                    value={tagDraft}
                    onChange={(event) => setTagDraft(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === ",") {
                        event.preventDefault();
                        addTag();
                      }
                    }}
                    aria-label="New tag"
                    placeholder="Add a tag and press Enter"
                    className={fieldClass}
                  />
                  <button
                    type="button"
                    onClick={addTag}
                    className="h-11 shrink-0 border border-line-strong px-4 text-sm text-ink transition-colors hover:border-blush hover:bg-blush-light hover:text-plum"
                  >
                    Add
                  </button>
                </div>
              </Section>

              <Section
                step="06"
                title="Features"
                subtitle="Included amenities listed with the service."
              >
                <div className="space-y-2">
                  {features.length === 0 ? (
                    <p className="rounded-sm border border-dashed border-line-strong px-3 py-3 text-xs text-faint">
                      No features yet.
                    </p>
                  ) : null}

                  {features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <input
                        value={feature}
                        onChange={(event) =>
                          updateFeature(index, event.target.value)
                        }
                        aria-label={`Feature ${index + 1}`}
                        placeholder="Air Conditioning"
                        className={fieldClass}
                      />
                      <button
                        type="button"
                        onClick={() => removeFeature(index)}
                        aria-label={`Remove feature ${index + 1}`}
                        className="flex h-11 w-11 shrink-0 items-center justify-center border border-line-strong text-faint transition-colors hover:border-blush hover:text-blush-strong"
                      >
                        <X size={16} strokeWidth={1.7} />
                      </button>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={addFeature}
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-blush-strong transition-colors hover:text-plum"
                >
                  <Plus size={14} strokeWidth={1.8} />
                  Add feature
                </button>
              </Section>

              <Section
                step="07"
                title="Venue details"
                subtitle="Only relevant when the service is a wedding venue."
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Hall name" htmlFor="hallName">
                    <input
                      id="hallName"
                      value={venue.hallName}
                      onChange={(event) =>
                        updateVenue("hallName", event.target.value)
                      }
                      placeholder="Rosewood Grand Ballroom"
                      className={fieldClass}
                    />
                  </Field>

                  <Field label="Hall type" htmlFor="hallType">
                    <input
                      id="hallType"
                      value={venue.hallType}
                      onChange={(event) =>
                        updateVenue("hallType", event.target.value)
                      }
                      placeholder="Convention Hall"
                      className={fieldClass}
                    />
                  </Field>

                  <Field label="Guest capacity" htmlFor="guestCapacity">
                    <input
                      id="guestCapacity"
                      type="number"
                      min={0}
                      step={1}
                      value={venue.guestCapacity}
                      onChange={(event) =>
                        updateVenue("guestCapacity", event.target.value)
                      }
                      placeholder="1000"
                      className={fieldClass}
                    />
                  </Field>

                  <Field label="Number of halls" htmlFor="numberOfHalls">
                    <input
                      id="numberOfHalls"
                      type="number"
                      min={0}
                      step={1}
                      value={venue.numberOfHalls}
                      onChange={(event) =>
                        updateVenue("numberOfHalls", event.target.value)
                      }
                      placeholder="3"
                      className={fieldClass}
                    />
                  </Field>

                  <Field label="Indoor / outdoor" htmlFor="indoorOutdoor">
                    <Select
                      id="indoorOutdoor"
                      value={venue.indoorOutdoor}
                      onChange={(value) =>
                        updateVenue("indoorOutdoor", value as IndoorOutdoor)
                      }
                    >
                      <option value="Indoor">Indoor</option>
                      <option value="Outdoor">Outdoor</option>
                      <option value="Indoor & Outdoor">Indoor &amp; Outdoor</option>
                    </Select>
                  </Field>

                  <div className="flex flex-col justify-end gap-2">
                    <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-ink">
                      <input
                        type="checkbox"
                        checked={venue.parkingAvailable}
                        onChange={(event) =>
                          updateVenue(
                            "parkingAvailable",
                            event.target.checked,
                          )
                        }
                        className="h-4 w-4 accent-blush"
                      />
                      Parking available
                    </label>

                    <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-ink">
                      <input
                        type="checkbox"
                        checked={venue.cateringAvailable}
                        onChange={(event) =>
                          updateVenue(
                            "cateringAvailable",
                            event.target.checked,
                          )
                        }
                        className="h-4 w-4 accent-blush"
                      />
                      Catering available
                    </label>
                  </div>
                </div>
              </Section>

              <div className="flex flex-wrap items-center gap-3 border-t border-line pt-6">
                <button
                  type="submit"
                  className="inline-flex h-12 items-center justify-center gap-2 bg-blush px-7 text-sm font-medium tracking-wide text-on-blush transition-colors duration-300 hover:bg-blush-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blush"
                >
                  <Save size={16} strokeWidth={1.7} />
                  Save service
                </button>

                <button
                  type="button"
                  onClick={resetForm}
                  className="inline-flex h-12 items-center justify-center gap-2 border border-line-strong px-5 text-sm text-ink transition-colors duration-300 hover:border-blush hover:bg-blush-light"
                >
                  Reset
                </button>

                <button
                  type="button"
                  onClick={copyJson}
                  className="inline-flex h-12 items-center justify-center gap-2 px-3 text-sm text-subtle transition-colors hover:text-blush-strong lg:hidden"
                >
                  {copied ? (
                    <Check size={16} strokeWidth={1.8} />
                  ) : (
                    <Copy size={16} strokeWidth={1.7} />
                  )}
                  {copied ? "Copied" : "Copy JSON"}
                </button>
              </div>
            </form>

            <aside className="lg:sticky lg:top-20 lg:self-start">
              <div className="overflow-hidden rounded-sm border border-[#3a2a2f] bg-[#221a1d]">
                <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3">
                  <div className="flex min-w-0 items-center gap-2">
                    <span className="h-2 w-2 shrink-0 rounded-full bg-blush" />
                    <span className="h-2 w-2 shrink-0 rounded-full bg-[#e3c9a0]" />
                    <span className="h-2 w-2 shrink-0 rounded-full bg-[#9ab79a]" />
                    <span className="ml-1 truncate font-mono text-[0.65rem] tracking-[0.18em] text-[#cbb9b4] uppercase">
                      service.json
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={copyJson}
                    className="inline-flex shrink-0 items-center gap-1.5 text-[0.7rem] text-[#e5c8cc] transition-colors hover:text-white"
                  >
                    {copied ? (
                      <Check size={13} strokeWidth={1.9} />
                    ) : (
                      <Copy size={13} strokeWidth={1.7} />
                    )}
                    {copied ? "Copied" : "Copy"}
                  </button>
                </div>

                <pre className="max-h-[30rem] overflow-auto px-4 py-4 font-mono text-[0.7rem] leading-relaxed break-words whitespace-pre-wrap text-[#efe3de] sm:max-h-[calc(100vh-14rem)]">
                  {json}
                </pre>
              </div>

              <p className="mt-3 text-[0.7rem] leading-relaxed text-faint">
                This preview mirrors the WedPlan service payload. Nothing is
                sent to a server yet.
              </p>
            </aside>
          </div>
        </div>
      </div>
    </main>
  );
}
