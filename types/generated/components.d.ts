import type { Schema, Struct } from '@strapi/strapi';

export interface CommonCard extends Struct.ComponentSchema {
  collectionName: 'components_common_cards';
  info: {
    displayName: 'Card';
  };
  attributes: {
    description: Schema.Attribute.Text;
    icon: Schema.Attribute.JSON &
      Schema.Attribute.CustomField<
        'plugin::strapi-plugin-iconhub.iconhub',
        {
          storeIconData: true;
          storeIconName: true;
        }
      >;
    title: Schema.Attribute.String;
  };
}

export interface CommonLinkWithIcon extends Struct.ComponentSchema {
  collectionName: 'components_common_link_with_icons';
  info: {
    displayName: 'Link with Icon';
  };
  attributes: {
    icon: Schema.Attribute.JSON &
      Schema.Attribute.CustomField<
        'plugin::strapi-plugin-iconhub.iconhub',
        {
          storeIconData: true;
          storeIconName: true;
        }
      >;
    title: Schema.Attribute.String;
    url: Schema.Attribute.String;
  };
}

export interface CommonSocialIcon extends Struct.ComponentSchema {
  collectionName: 'components_common_social_icons';
  info: {
    displayName: 'Social Icon';
  };
  attributes: {
    icon: Schema.Attribute.JSON &
      Schema.Attribute.CustomField<
        'plugin::strapi-plugin-iconhub.iconhub',
        {
          storeIconData: true;
          storeIconName: true;
        }
      >;
    url: Schema.Attribute.String;
  };
}

export interface ComponentsAboutFooter extends Struct.ComponentSchema {
  collectionName: 'components_components_about_footers';
  info: {
    displayName: 'About Footer';
  };
  attributes: {
    description: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface ComponentsAboutOrganization extends Struct.ComponentSchema {
  collectionName: 'components_components_about_organizations';
  info: {
    displayName: 'About Organization';
  };
  attributes: {
    cards: Schema.Attribute.Component<'common.card', true>;
    title: Schema.Attribute.Text;
  };
}

export interface ComponentsContact extends Struct.ComponentSchema {
  collectionName: 'components_components_contacts';
  info: {
    displayName: 'Contact';
  };
  attributes: {
    address: Schema.Attribute.String;
    contactForm: Schema.Attribute.Component<'contact.contact-form', false>;
    link: Schema.Attribute.Component<'common.link-with-icon', true>;
    socialLinks: Schema.Attribute.Component<'common.social-icon', true>;
    title: Schema.Attribute.String;
  };
}

export interface ComponentsContactInfoFooter extends Struct.ComponentSchema {
  collectionName: 'components_components_contact_info_footers';
  info: {
    displayName: 'Contact Info Footer';
  };
  attributes: {
    address: Schema.Attribute.String;
    link: Schema.Attribute.Component<'common.link-with-icon', true>;
    title: Schema.Attribute.String;
  };
}

export interface ComponentsDropdown extends Struct.ComponentSchema {
  collectionName: 'components_components_dropdowns';
  info: {
    displayName: 'Dropdown';
  };
  attributes: {
    dropDown: Schema.Attribute.Component<'components.link', true>;
    title: Schema.Attribute.String;
  };
}

export interface ComponentsFollowUs extends Struct.ComponentSchema {
  collectionName: 'components_components_follow_uses';
  info: {
    displayName: 'Follow Us';
  };
  attributes: {
    socialLinks: Schema.Attribute.Component<'common.social-icon', true>;
    title: Schema.Attribute.String;
  };
}

export interface ComponentsLink extends Struct.ComponentSchema {
  collectionName: 'components_components_links';
  info: {
    displayName: 'Link';
  };
  attributes: {
    isExternal: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    title: Schema.Attribute.String;
    url: Schema.Attribute.String;
  };
}

export interface ComponentsQuickLink extends Struct.ComponentSchema {
  collectionName: 'components_components_quick_links';
  info: {
    displayName: 'Quick Link';
    icon: 'link';
  };
  attributes: {
    link: Schema.Attribute.Component<'components.link', true>;
    title: Schema.Attribute.String;
  };
}

export interface ComponentsSlides extends Struct.ComponentSchema {
  collectionName: 'components_components_slides';
  info: {
    displayName: 'Slides';
  };
  attributes: {
    slides: Schema.Attribute.Component<'shared.slider', true>;
  };
}

export interface ContactContactForm extends Struct.ComponentSchema {
  collectionName: 'components_contact_contact_forms';
  info: {
    displayName: 'Contact Form';
  };
  attributes: {
    email: Schema.Attribute.Email;
    firstName: Schema.Attribute.String;
    lastName: Schema.Attribute.String;
    message: Schema.Attribute.Text;
    phone: Schema.Attribute.String;
  };
}

export interface LayoutFooter extends Struct.ComponentSchema {
  collectionName: 'components_layout_footers';
  info: {
    displayName: 'Footer';
  };
  attributes: {
    about: Schema.Attribute.Component<'components.about-footer', false>;
    contactInformation: Schema.Attribute.Component<
      'components.contact-info-footer',
      false
    >;
    copyRight: Schema.Attribute.String;
    followUs: Schema.Attribute.Component<'components.follow-us', false>;
    quickLinks: Schema.Attribute.Component<'components.quick-link', false>;
  };
}

export interface LayoutMainMenu extends Struct.ComponentSchema {
  collectionName: 'components_layout_main_menus';
  info: {
    displayName: 'Main Menu';
  };
  attributes: {
    button: Schema.Attribute.Component<'components.link', true>;
    logo: Schema.Attribute.Media<'images'>;
    menu: Schema.Attribute.Component<'components.link', true>;
    subMenu: Schema.Attribute.Component<'components.dropdown', true>;
  };
}

export interface LayoutTopHeader extends Struct.ComponentSchema {
  collectionName: 'components_layout_top_headers';
  info: {
    displayName: 'Top Header';
  };
  attributes: {
    socialIcon: Schema.Attribute.Component<'common.social-icon', true>;
  };
}

export interface SharedMedia extends Struct.ComponentSchema {
  collectionName: 'components_shared_media';
  info: {
    displayName: 'Media';
    icon: 'file-video';
  };
  attributes: {};
}

export interface SharedQuote extends Struct.ComponentSchema {
  collectionName: 'components_shared_quotes';
  info: {
    displayName: 'Quote';
    icon: 'indent';
  };
  attributes: {
    body: Schema.Attribute.Text;
  };
}

export interface SharedRichText extends Struct.ComponentSchema {
  collectionName: 'components_shared_rich_texts';
  info: {
    description: '';
    displayName: 'Rich text';
    icon: 'align-justify';
  };
  attributes: {};
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seos';
  info: {
    description: '';
    displayName: 'Seo';
    icon: 'allergies';
    name: 'Seo';
  };
  attributes: {
    metaDescription: Schema.Attribute.Text & Schema.Attribute.Required;
    metaTitle: Schema.Attribute.String & Schema.Attribute.Required;
    shareImage: Schema.Attribute.Media<'images'>;
  };
}

export interface SharedSlider extends Struct.ComponentSchema {
  collectionName: 'components_shared_sliders';
  info: {
    description: '';
    displayName: 'Slider';
    icon: 'address-book';
  };
  attributes: {
    heading: Schema.Attribute.String;
    link: Schema.Attribute.Component<'components.link', false>;
    media: Schema.Attribute.Media<'images' | 'videos'>;
    subHeading: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'common.card': CommonCard;
      'common.link-with-icon': CommonLinkWithIcon;
      'common.social-icon': CommonSocialIcon;
      'components.about-footer': ComponentsAboutFooter;
      'components.about-organization': ComponentsAboutOrganization;
      'components.contact': ComponentsContact;
      'components.contact-info-footer': ComponentsContactInfoFooter;
      'components.dropdown': ComponentsDropdown;
      'components.follow-us': ComponentsFollowUs;
      'components.link': ComponentsLink;
      'components.quick-link': ComponentsQuickLink;
      'components.slides': ComponentsSlides;
      'contact.contact-form': ContactContactForm;
      'layout.footer': LayoutFooter;
      'layout.main-menu': LayoutMainMenu;
      'layout.top-header': LayoutTopHeader;
      'shared.media': SharedMedia;
      'shared.quote': SharedQuote;
      'shared.rich-text': SharedRichText;
      'shared.seo': SharedSeo;
      'shared.slider': SharedSlider;
    }
  }
}
