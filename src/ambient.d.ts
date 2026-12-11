/** Contact Information */
declare module '$content/contact_data.*.yaml' {
	const attributes: {
		/** General Email */ email?: string;
		/** Subscription Email */ email_subscribe?: string;
		/** Hiring Email */ email_hiring?: string;
		/** WhatsApp Business Number */ whatsapp?: string;
		/** Google Maps Embedded URL */ maps?: string;
		/** Locations */ locations?: {
			/** Location Name */ name?: string;
			/** Phone Number */ phone?: string;
			/** Address */ address?: string;
		}[];
	};
	export default attributes;
}

/** Translation Settings */
declare module '$content/i18n.*.yaml' {
	const attributes: {
		/** Languages */ languages?: {
			/** Language Name */ name?: string;
			/** Language Icon */ icon?: string;
			/** ISO 639-1 Code */ code?: string;
			/** Locale ISO 3166-1 Code */ locale?: string;
		}[];
	};
	export default attributes;
}

/** Website Info Translation */
declare module '$content/site.*.yaml' {
	const attributes: {
		/** Long Company Name */ title: string;
		/** Short Company Name */ short_title: string;
		/** Display Company Name */ logo_title: string;
		/** Display Company Name Pronounciation */ logo_title_aria: string;
		/** Slogan */ logo_subtitle: string;
		/** Description */ description: string;
		/** Background Picture */ background_picture: string;
		/** Keywords */ keywords: string[];
		/** Base URL */ base_url: string[];
		/** Header Section */ header: {
			/** Open Navigation Menu */ menu_open: string;
			/** Close Navigation Menu */ menu_close: string;
			/** Homepage Button Label */ homepage: string;
			/** Home Button Label */ home: string;
			/** Profile Button Label */ profile: string;
			/** News Button Label */ news: string;
			/** Contact Button Label */ contact: string;
			/** Language Button Label */ language: string;
			/** Navigation Guide for blind people */ aria_pages: string;
			/** Language Selector Guide for blind people */ aria_languages: string;
		};
		/** Footer Section */ footer: {
			/** Copyright Notice */ copyright: string;
			/** Privacy Link Label */ privacy: string;
			/** Terms & Conditions Link Label */ terms: string;
			/** Career Center Link Label */ career: string;
			/** Sitemap Link Label */ sitemap: string;
			/** Newsletter Link Label */ newsletter: string;
		};
		/** General Guides for blind people */ aria: {
			/** Scroll to Left */ scroll_left: string;
			/** Scroll to Right */ scroll_right: string;
		};
		/** Update Date Label */ update_date_prefix: string;
		/** Enable JavaScript Notice */ enable_javascript: string;
	};
	export default attributes;
}

/** Homepage Translation */
declare module '$content/home.*.yaml' {
	const attributes: {
		/** Appointment */ appointment: string;
		/** Case Study */ case_study: string;
		/** Expertise */ expertise: {
			/** Title */ title: string;
			/** Call-to-Action */ cta: string;
			/** Call-to-Action Description for blind people */ cta_aria: string;
			/** Items */ items: {
				/** Item Name */ name: string;
				/** Picture */ picture: string;
				/** Picture Description for blind people */ picture_alt: string;
			}[];
		};
		/** News */ news: {
			/** Title */ title: string;
			/** Call-to-Action */ cta: string;
			/** Call-to-Action Description for blind people */ cta_aria: string;
		};
		/** Solutions */ solution: {
			/** Title */ title: string;
			/** Items */ items: {
				/** Item Name */ name: string;
				/** Picture */ picture: string;
				/** Picture Description for blind people */ picture_alt: string;
			}[];
		};
		/** Certifications */ certification: {
			/** Title */ title: string;
			/** Items */ items?: {
				/** Certification Name */ name: string;
				/** Picture */ picture: string;
				/** URL */ link: string;
			}[];
		};
		/** Our Clients */ our_client: {
			/** Title */ title: string;
			/** Items */ items: {
				/** Client Name */ name: string;
				/** Picture */ picture: string;
				/** URL */ link: string;
			}[];
		};
		/** Testimony */ testimony: {
			/** Title */ title: string;
			/** Additional text for blind people */ aria: {
				/** Prefix for each item */ prefix: string;
				/** Prefix for facial description */ facial_desc_prefix: string;
				/** Prefix for each review */ message_prefix: string;
			};
			/** Items */ items?: {
				/** Reviewer Name */ name: string;
				/** Reviewer Photo */ person_picture: string;
				/** Facial Description for blind people */ facial_description: string;
				/** Reviewer Affiliation */ affiliation: string;
				/** Review Message */ message: string;
			}[];
		};
		/** Timeline */ timeline: {
			/** Title */ title: string;
			/** Items */ items: {
				/** Milestone Name */ name: string;
				/** Description */ description: string;
			}[];
		};
		/** Contact */ contact: {
			/** Title */ title: string;
			/** Button Label */ button: string;
		};
	};
	export default attributes;
}

/** Profile Page Translation */
declare module '$content/profile.*.yaml' {
	const attributes: {
		/** Webpage Title */ title: string;
		/** Webpage Purpose */ purpose: string;
		/** Picture */ picture: string;
		/** Picture Description for blind people */ picture_alt: string;
		/** Webpage Description */ description: string;
		/** Expert Section Title */ subtitle_expert: string;
		/** Journey Section Title */ professional_journey: string;
		/** Expert People */ people: {
			/** Full Name */ name: string;
			/** Professional Title */ title: string;
			/** Photo */ picture: string;
			/** Describe Appearance for blind people */ picture_alt: string;
			/** Biography */ biography: string;
			/** Professional Journey */ journey?: {
				/** Activity Name */ what: string;
				/** Affiliated with */ affiliation: string;
				/** Location */ where: string;
				/** Date Range */ when: string;
				/** Description */ how: string;
			}[];
		}[];
		/** Person Description for blind people */ people_aria: {
			/** Appearance */ appearance: string;
			/** Title */ title: string;
			/** Expand Button Label */ expand: string;
			/** Expand Button Description */ expand_a11y: string;
			/** Collapse Button Label */ collapse: string;
			/** Collapse Button Description */ collapse_a11y: string;
			/** Biography */ biography: string;
			/** Journey */ journey: {
				/** Affiliation */ affiliation: string;
				/** Location */ where: string;
				/** When */ when: string;
				/** Description */ how: string;
			};
		};
	};
	export default attributes;
}

/** Contact Page Translation */
declare module '$content/contact.*.yaml' {
	const attributes: {
		/** Webpage Title in Tabs */ title: string;
		/** Webpage Title in Page */ page_title: string;
		/** Webpage Purpose */ purpose: string;
		/** Wait for Loading */ loading_reveal: string;
		/** Click to Reveal */ click_to_reveal: string;
		/** Info Section Title */ info_title: string;
		/** Email Hint for blind people */ email_aria: string;
		/** WhatsApp Hint for blind people */ whatsapp_aria: string;
		/** Location Section Title */ location_title: string;
		/** Phone Call Hint for blind people */ phone_aria: string;
		/** Location Hint for blind people */ location_aria: string;
		/** Disclaimer Notice */ disclaimer: string;
		/** Contact Form Section */ form: {
			/** Title */ title: string;
			/** Sender Name */ sender_name: string;
			/** Sender Email */ sender_email: string;
			/** Subject */ subject: string;
			/** Message */ message: string;
			/** Privacy Note */ privacy_note: string;
			/** Privacy Link Label */ privacy_link: string;
			/** Send Button Label */ send: string;
		};
		/** Maps Section Title */ maps_title: string;
		/** Transition Hint to Maps for blind people */ maps_iframe_aria: string;
	};
	export default attributes;
}

/** Privacy Policy Translation */
declare module '$content/privacy_policy.*.md' {
	export const attributes: {
		/** Page Title */ title: string;
		/** Page Purpose */ purpose: string;
		/** Update Date & Time */ updated_at: string;
	};
	export const html: string;
}

/** Terms of Use Translation */
declare module '$content/terms_of_use.*.md' {
	export const attributes: {
		/** Page Title */ title: string;
		/** Page Purpose */ purpose: string;
		/** Update Date & Time */ updated_at: string;
	};
	export const html: string;
}

/** News */
declare module '$content/news/*.yaml' {
	const attributes: {
		/** Title */ title: string;
		/** Publication Date, */ published_at: string;
		/** Article Type */ type: string;
		/** Topic */ topic: string;
		/** Keywords */ keywords: string[];
		/** Banner Picture */ picture: string;
		/** Banner Picture Description for blind people */ picture_alt: string;
		/** Summary */ summary: string;
		/** Content */ body: string;
	};
	export default attributes;
}

/** News */
declare module '$content/news/*.yml' {
	import attributes from '$content/news/*.yaml';
	export default attributes;
}

/** News */
declare module '$content/news/*.json' {
	import attributes from '$content/news/*.yaml';
	export default attributes;
}

/** News */
declare module '$content/news/*.toml' {
	import attributes from '$content/news/*.yaml';
	export default attributes;
}

/** News */
declare module '$content/news/*.md' {
	export const attributes: {
		/** Title */ title: string;
		/** Publication Date, */ published_at: string;
		/** Article Type */ type: string;
		/** Topic */ topic: string;
		/** Keywords */ keywords: string[];
		/** Banner Picture */ picture: string;
		/** Banner Picture Description for blind people */ picture_alt: string;
		/** Summary */ summary: string;
	};
	export const html: string;
}
