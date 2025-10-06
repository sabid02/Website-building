export interface Template {
  [key: string]: number | string | Styles | Variables ;
  id: number;
  name: string;
  business_name: string;
  description: string;
  content: string;
  styles: Styles;
  owner: number;
  variables: Variables;
}

// types/template.ts
export interface Styles {
  [key: string]: string | number | undefined;
  fontFamily: string;
  backgroundColor: string;
  textColor: string;
  headingSize: number;
  paragraphSize: number;
  primaryColor: string;
  accentColor: string;
  secondaryColor: string;
}
export interface Variables {
  [key: string]: string | number | undefined;
  // --- Product template ---
  product_name?: string;
  product_description?: string;
  product_price?: string;
  product_emoji?: string;
  tagline?: string;
  feature1_title?: string;
  feature1_description?: string;
  feature2_title?: string;
  feature2_description?: string;
  feature3_title?: string;
  feature3_description?: string;
  cta_title?: string;
  cta_description?: string;
  cta_link?: string;
  cta_button_text?: string;
  contact_email?: string;
  contact_phone?: string;
  website_url?: string;
  footer_text?: string;

  // --- Business template ---
  cta_text?: string;
  service1_title?: string;
  service1_description?: string;
  service2_title?: string;
  service2_description?: string;
  service3_title?: string;
  service3_description?: string;
  about_text?: string;
  stat1_number?: string;
  stat1_label?: string;
  stat2_number?: string;
  stat2_label?: string;
  stat3_number?: string;
  stat3_label?: string;
  social_facebook?: string;
  social_twitter?: string;
  social_linkedin?: string;
  social_instagram?: string;

  // --- Portfolio template ---
  profile_emoji?: string;
  skill1_icon?: string;
  skill1_title?: string;
  skill1_description?: string;
  skill2_icon?: string;
  skill2_title?: string;
  skill2_description?: string;
  skill3_icon?: string;
  skill3_title?: string;
  skill3_description?: string;
  project1_icon?: string;
  project1_title?: string;
  project1_description?: string;
  project1_demo?: string;
  project1_github?: string;
  project2_icon?: string;
  project2_title?: string;
  project2_description?: string;
  project2_demo?: string;
  project2_github?: string;
  blog1_icon?: string;
  blog1_title?: string;
  blog1_excerpt?: string;
  blog1_date?: string;
  blog2_icon?: string;
  blog2_title?: string;
  blog2_excerpt?: string;
  blog2_date?: string;
  blog3_icon?: string;
  blog3_title?: string;
  blog3_excerpt?: string;
  blog3_date?: string;
  contact_intro?: string;
  contact_location?: string;
  social_github?: string;

  // --- Event template ---
  event_name?: string;
  event_description?: string;
  event_date?: string;
  event_time?: string;
  event_location?: string;
  event_capacity?: string;
  event_type?: string;
  event_emoji?: string;
  event_highlights?: string;
  speaker1_name?: string;
  speaker1_title?: string;
  speaker1_bio?: string;
  speaker1_emoji?: string;
  speaker2_name?: string;
  speaker2_title?: string;
  speaker2_bio?: string;
  speaker2_emoji?: string;
  speaker3_name?: string;
  speaker3_title?: string;
  speaker3_bio?: string;
  speaker3_emoji?: string;
  schedule1_time?: string;
  schedule1_title?: string;
  schedule1_description?: string;
  schedule2_time?: string;
  schedule2_title?: string;
  schedule2_description?: string;
  schedule3_time?: string;
  schedule3_title?: string;
  schedule3_description?: string;
  ticket1_name?: string;
  ticket1_price?: string;
  ticket1_feature1?: string;
  ticket1_feature2?: string;
  ticket1_feature3?: string;
  ticket1_link?: string;
  ticket2_name?: string;
  ticket2_price?: string;
  ticket2_feature1?: string;
  ticket2_feature2?: string;
  ticket2_feature3?: string;
  ticket2_link?: string;
  ticket3_name?: string;
  ticket3_price?: string;
  ticket3_feature1?: string;
  ticket3_feature2?: string;
  ticket3_feature3?: string;
  ticket3_link?: string;

  // --- Restaurant template ---
  restaurant_name?: string;
  restaurant_description?: string;
  restaurant_emoji?: string;
  chef_name?: string;
  chef_title?: string;
  chef_bio?: string;
  chef_photo?: string;
  appetizer1_name?: string;
  appetizer1_description?: string;
  appetizer1_price?: string;
  main1_name?: string;
  main1_description?: string;
  main1_price?: string;
  dessert1_name?: string;
  dessert1_description?: string;
  dessert1_price?: string;
}
