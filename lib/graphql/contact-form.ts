import { fetchGraphQL } from "@/lib/graphql/client";
import { decodeHtmlEntities, getGravityForm } from "@/lib/gravity-forms";
import type { GravityFormData } from "@/lib/gravity-forms";

// Homepage contact ACF + linked Gravity Form.
export type ContactFormBlockData = {
  headingLine1: string;
  headingHighlight: string;
  description: string[];
  supportLink: { url: string; title: string } | null;
  form: GravityFormData;
};

type ContactFormAcfResponse = {
  page: {
    homePageContent: {
      contactHeadingLine1: string | null;
      contactHeadingHighlight: string | null;
      contactDescription:
        | Array<{ paragraph: string | null } | null>
        | null;
      contactSupportLink: {
        url: string | null;
        title: string | null;
      } | null;
      contactFormId: number | null;
    } | null;
  } | null;
};

const CONTACT_FORM_BLOCK_QUERY = /* GraphQL */ `
  query ContactFormBlock {
    page(id: "/", idType: URI) {
      homePageContent {
        contactHeadingLine1
        contactHeadingHighlight
        contactDescription {
          paragraph
        }
        contactSupportLink {
          url
          title
        }
        contactFormId
      }
    }
  }
`;

export async function getHomepageContactForm(): Promise<ContactFormBlockData | null> {
  try {
    const data = await fetchGraphQL<ContactFormAcfResponse>(
      CONTACT_FORM_BLOCK_QUERY,
    );
    const fields = data.page?.homePageContent;
    const headingLine1 = fields?.contactHeadingLine1?.trim();
    const headingHighlight = fields?.contactHeadingHighlight?.trim();
    const formId = fields?.contactFormId;

    if (!headingLine1 || !headingHighlight || !formId) {
      return null;
    }

    const form = await getGravityForm(formId);
    if (!form) return null;

    const description = (fields.contactDescription ?? [])
      .map((row) => decodeHtmlEntities(row?.paragraph?.trim() || ""))
      .filter(Boolean);

    const linkUrl = fields.contactSupportLink?.url?.trim();
    const linkTitle = fields.contactSupportLink?.title?.trim();

    return {
      headingLine1: decodeHtmlEntities(headingLine1),
      headingHighlight: decodeHtmlEntities(headingHighlight),
      description,
      supportLink:
        linkUrl && linkTitle
          ? {
              url: linkUrl,
              title: decodeHtmlEntities(linkTitle),
            }
          : null,
      form,
    };
  } catch (error) {
    console.error("Failed to load homepage contact form from WordPress:", error);
    return null;
  }
}
