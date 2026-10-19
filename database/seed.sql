-- Pillars of Hope starting content.
-- Run this once after schema.sql.
--
-- Default staff sign-in (change it from Admin after the first visit):
-- email: admin@pillarsofhope.local
-- password: ChangeMe-Hope-2026

USE pillarofhope;

INSERT IGNORE INTO admins (name, email, password_hash) VALUES
(
  'Site admin',
  'admin@pillarsofhope.local',
  '$2y$12$6z5LJel/URZ8bx6zDWQbEetLyFnU7bwpoHLUEgrcaD2miQm/9l.RK'
);

INSERT IGNORE INTO stories (slug, title, description, details, image, href, href_label, sort_order, published) VALUES
(
  'joyful-moments',
  'Joyful Moments in Our Program',
  'Our seniors enjoy weekly activities, from arts and crafts to storytelling sessions.',
  JSON_ARRAY(
    'Weekly gatherings give seniors time for arts and crafts, storytelling, and simply being together.',
    'These sessions are part of the social program and are supported by staff and volunteers.',
    'The point of the time together is company, shared memories, and a happier week.'
  ),
  '/assets/uploads/106449.jpg',
  '/our-programs',
  'See our programs',
  1,
  1
),
(
  'volunteers-bringing-smiles',
  'Volunteers Bringing Smiles',
  'Dedicated volunteers help with meals, companionship, and health check-ins.',
  JSON_ARRAY(
    'Volunteers sit with seniors, help at mealtimes, and support health check-ins.',
    'That time turns a routine visit into conversation and practical help.',
    'People who want to join start by contacting the team and attending orientation.'
  ),
  '/assets/uploads/106947.jpg',
  '/volunteer',
  'Volunteer with us',
  2,
  1
),
(
  'support-that-changes-lives',
  'Support That Changes Lives',
  'Donations have enabled us to improve facilities and provide essential services.',
  JSON_ARRAY(
    'Gifts help pay for daily care, wellness programs, and companionship.',
    'Donations have also been used to improve facilities and keep essential services available.',
    'To give, reach Hannah Bwanali using the details on the donate page.'
  ),
  '/assets/uploads/106463.jpg',
  '/donate',
  'How to donate',
  3,
  1
);

INSERT IGNORE INTO programs (slug, title, description, details, image, href, href_label, sort_order, published) VALUES
(
  'daily-elderly-care',
  'Daily Elderly Care',
  'Providing daily assistance and companionship to ensure seniors live with dignity.',
  JSON_ARRAY(
    'Staff and volunteers help with everyday routines so seniors can stay comfortable in the community.',
    'Companionship visits give people someone to talk with and check in on them through the day.',
    'The aim of this care is dignity, comfort, and steady support for each older person.'
  ),
  '/assets/uploads/106455.jpg',
  '/volunteer',
  'Volunteer with us',
  1,
  1
),
(
  'health-and-wellness',
  'Health & Wellness',
  'Regular medical checkups, nutritious meals, and wellness guidance.',
  JSON_ARRAY(
    'Community checkups cover basic health monitoring, including visits where a clinician can check blood pressure.',
    'Nutritious meals and practical guidance help seniors keep their strength and feel well day to day.',
    'Health support sits alongside emotional care, so treatment is paired with comfort and dignity.'
  ),
  '/assets/uploads/106451.jpg',
  '/donate',
  'Support this work',
  2,
  1
),
(
  'social-engagement',
  'Social Engagement',
  'Activities, clubs, and events that foster community and happiness.',
  JSON_ARRAY(
    'Weekly activities include arts and crafts and storytelling sessions.',
    'Clubs and community gatherings give seniors a place to meet neighbours and share time together.',
    'These moments are meant to build friendship, reduce isolation, and bring joy into the week.'
  ),
  '/assets/uploads/106449.jpg',
  '/stories/joyful-moments',
  'Read a story',
  3,
  1
),
(
  'volunteer-programs',
  'Volunteer Programs',
  'Opportunities to get involved and make a positive impact in seniors’ lives.',
  JSON_ARRAY(
    'Volunteers help with companionship, meals, health check-ins, and daily activities.',
    'New volunteers contact the team, attend an orientation on programs and safety, then join the work.',
    'The program is open to people who want to spend time with seniors and support events.'
  ),
  '/assets/uploads/106947.jpg',
  '/volunteer',
  'Become a volunteer',
  4,
  1
);
