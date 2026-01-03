-- Comprehensive Spa & Salon Services Migration
-- This file populates the services table with all service categories

-- Clear existing services (optional - comment out if you want to keep existing data)
-- DELETE FROM services;

-- 1. SPA THERAPIES (Spa & Relaxation Services)
INSERT INTO services (name, category, description, price, duration, image_url) VALUES
('Swedish Massage', 'Spa Therapies', 'Classic full body massage for ultimate relaxation and stress relief', 2000, '60 mins', 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80'),
('Deep Tissue Massage', 'Spa Therapies', 'Intensive massage targeting deep muscle layers to relieve chronic tension', 2800, '60 mins', 'https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80'),
('Aroma Therapy Massage', 'Spa Therapies', 'Relaxing massage with premium essential oils for mind and body harmony', 2200, '60 mins', 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80'),
('Hot Stone Massage', 'Spa Therapies', 'Therapeutic massage using heated volcanic stones for deep relaxation', 3200, '75 mins', 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80'),
('Thai Massage', 'Spa Therapies', 'Traditional Thai bodywork combining acupressure and yoga stretches', 2500, '90 mins', 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80'),
('Balinese Massage', 'Spa Therapies', 'Exotic Indonesian massage with gentle stretches and aromatherapy', 2600, '75 mins', 'https://images.unsplash.com/photo-1596178060671-7a80dc8059ea?auto=format&fit=crop&q=80'),
('Head, Neck & Shoulder Massage', 'Spa Therapies', 'Targeted relief for upper body tension and headaches', 1200, '30 mins', 'https://images.unsplash.com/photo-1519824145371-296894a0daa9?auto=format&fit=crop&q=80'),
('Foot Reflexology', 'Spa Therapies', 'Pressure point therapy on feet to promote overall wellness', 1500, '45 mins', 'https://images.unsplash.com/photo-1598970434795-0c54fe7c0648?auto=format&fit=crop&q=80'),
('Stress Relief Therapy', 'Spa Therapies', 'Customized treatment to reduce stress and restore balance', 2400, '60 mins', 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&q=80'),
('Relaxation Therapy', 'Spa Therapies', 'Gentle full body treatment for complete mental and physical relaxation', 2100, '60 mins', 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&q=80'),
('Detox Body Massage', 'Spa Therapies', 'Lymphatic drainage massage to eliminate toxins and reduce bloating', 2700, '75 mins', 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&q=80'),
('Signature Spa Therapy', 'Spa Therapies', 'Our exclusive premium treatment combining multiple techniques', 4500, '120 mins', 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80'),
('Couple Spa', 'Spa Therapies', 'Romantic spa experience for two with side-by-side treatments', 5500, '90 mins', 'https://images.unsplash.com/photo-1600334045627-9f61a5833a8e?auto=format&fit=crop&q=80'),
('Herbal Massage', 'Spa Therapies', 'Traditional massage using warm herbal compress pouches', 2300, '60 mins', 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80'),

-- 2. BODY TREATMENTS (Body Care & Treatments)
('Body Polishing', 'Body Treatments', 'Luxurious exfoliation treatment for silky smooth, glowing skin', 3000, '75 mins', 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80'),
('Body Scrub', 'Body Treatments', 'Invigorating full body exfoliation to remove dead skin cells', 2500, '60 mins', 'https://images.unsplash.com/photo-1560750588-73207b1ef5b8?auto=format&fit=crop&q=80'),
('Body Whitening Treatment', 'Body Treatments', 'Advanced skin brightening therapy for even-toned radiant skin', 4500, '90 mins', 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&q=80'),
('Body Tan Removal', 'Body Treatments', 'Effective treatment to remove sun tan and restore natural skin tone', 3500, '75 mins', 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=80'),
('Body Wrap Therapy', 'Body Treatments', 'Detoxifying wrap treatment for skin tightening and nourishment', 3800, '90 mins', 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&q=80'),
('Chocolate Body Therapy', 'Body Treatments', 'Indulgent chocolate-infused treatment for soft, moisturized skin', 4200, '90 mins', 'https://images.unsplash.com/photo-1499638673689-79a0b5115d87?auto=format&fit=crop&q=80'),
('Coffee Body Scrub', 'Body Treatments', 'Energizing coffee scrub to exfoliate and reduce cellulite', 2800, '60 mins', 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&q=80'),
('Gold Body Treatment', 'Body Treatments', 'Luxurious 24K gold-infused treatment for radiant, youthful skin', 6500, '120 mins', 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80'),
('Herbal Body Treatment', 'Body Treatments', 'Natural herbal therapy for skin rejuvenation and wellness', 3200, '75 mins', 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80'),
('Dead Skin Removal', 'Body Treatments', 'Deep exfoliation treatment to remove dead skin and reveal fresh skin', 2200, '45 mins', 'https://images.unsplash.com/photo-1560750588-73207b1ef5b8?auto=format&fit=crop&q=80'),
('Underarm Brightening', 'Body Treatments', 'Specialized treatment to lighten and smoothen underarm skin', 1800, '30 mins', 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&q=80'),

-- 3. SKIN & FACIAL CARE
('Clean-Up Facial', 'Skin & Facial Care', 'Quick cleansing facial for instant freshness and glow', 1200, '45 mins', 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80'),
('Classic Facial', 'Skin & Facial Care', 'Traditional facial treatment for all skin types', 1800, '60 mins', 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80'),
('Fruit Facial', 'Skin & Facial Care', 'Natural fruit extract facial for radiant, glowing skin', 2000, '60 mins', 'https://images.unsplash.com/photo-1596701062351-8c2c14d1fdd0?auto=format&fit=crop&q=80'),
('Gold Facial', 'Skin & Facial Care', 'Premium 24K gold facial for anti-aging and radiance', 2500, '60 mins', 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80'),
('Diamond Facial', 'Skin & Facial Care', 'Luxurious diamond dust facial for instant brightness and glow', 3500, '75 mins', 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80'),
('Pearl Facial', 'Skin & Facial Care', 'Pearl-infused facial for luminous, fair complexion', 2800, '60 mins', 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&q=80'),
('Anti-Aging Facial', 'Skin & Facial Care', 'Advanced treatment to reduce wrinkles and fine lines', 3500, '75 mins', 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80'),
('Hydrating Facial', 'Skin & Facial Care', 'Deep moisturizing facial for dry and dehydrated skin', 2200, '60 mins', 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80'),
('Acne Treatment Facial', 'Skin & Facial Care', 'Specialized facial to treat and prevent acne breakouts', 2500, '60 mins', 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80'),
('Skin Brightening Facial', 'Skin & Facial Care', 'Intensive brightening treatment for even skin tone', 2800, '60 mins', 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&q=80'),
('Oxygen Facial', 'Skin & Facial Care', 'Oxygen-infused facial for instant glow and rejuvenation', 3200, '60 mins', 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80'),
('Hydra Facial', 'Skin & Facial Care', 'Advanced hydradermabrasion treatment for deep cleansing', 4500, '75 mins', 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80'),
('Skin Polishing', 'Skin & Facial Care', 'Microdermabrasion treatment for smooth, refined skin texture', 3000, '60 mins', 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80'),
('Detan Facial', 'Skin & Facial Care', 'Tan removal facial to restore natural skin complexion', 1800, '45 mins', 'https://images.unsplash.com/photo-1596701062351-8c2c14d1fdd0?auto=format&fit=crop&q=80'),
('Skin Tightening Treatment', 'Skin & Facial Care', 'Non-invasive treatment to firm and tighten facial skin', 4000, '75 mins', 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80'),

-- 4. HAIR CARE & STYLING
('Hair Cut', 'Hair Care & Styling', 'Professional haircut styled by expert stylists', 800, '45 mins', 'https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&q=80'),
('Hair Wash & Blow Dry', 'Hair Care & Styling', 'Luxury hair wash with professional blow dry styling', 600, '30 mins', 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80'),
('Hair Spa', 'Hair Care & Styling', 'Deep conditioning treatment for silky, healthy hair', 1500, '60 mins', 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80'),
('Hair Smoothening', 'Hair Care & Styling', 'Semi-permanent treatment for smooth, frizz-free hair', 4500, '120 mins', 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80'),
('Hair Straightening', 'Hair Care & Styling', 'Permanent straightening treatment for sleek, straight hair', 5500, '150 mins', 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80'),
('Hair Rebonding', 'Hair Care & Styling', 'Chemical straightening for permanently straight hair', 6000, '180 mins', 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80'),
('Hair Coloring', 'Hair Care & Styling', 'Professional hair coloring with premium products', 3500, '90 mins', 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80'),
('Global Hair Color', 'Hair Care & Styling', 'Full head ammonia-free premium hair coloring', 4500, '120 mins', 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80'),
('Root Touch-Up', 'Hair Care & Styling', 'Color touch-up for hair roots and regrowth', 1800, '45 mins', 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80'),
('Highlights & Balayage', 'Hair Care & Styling', 'Modern highlighting techniques for dimensional color', 5500, '150 mins', 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80'),
('Keratin Treatment', 'Hair Care & Styling', 'Protein treatment for smooth, shiny, manageable hair', 6500, '150 mins', 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80'),
('Hair Botox Treatment', 'Hair Care & Styling', 'Advanced treatment to repair damaged hair and add volume', 5500, '120 mins', 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80'),
('Hair Fall Treatment', 'Hair Care & Styling', 'Therapeutic treatment to reduce hair fall and promote growth', 2500, '60 mins', 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80'),
('Dandruff Treatment', 'Hair Care & Styling', 'Specialized scalp treatment to eliminate dandruff', 1800, '45 mins', 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80'),

-- 5. NAIL STUDIO (Nail Care Services)
('Manicure', 'Nail Studio', 'Classic hand and nail care treatment', 800, '30 mins', 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&q=80'),
('Pedicure', 'Nail Studio', 'Relaxing foot and nail care treatment', 1000, '45 mins', 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&q=80'),
('Spa Manicure', 'Nail Studio', 'Luxury manicure with exfoliation and massage', 1200, '45 mins', 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&q=80'),
('Spa Pedicure', 'Nail Studio', 'Premium pedicure with scrub and massage', 1500, '60 mins', 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&q=80'),
('Gel Nails', 'Nail Studio', 'Long-lasting gel polish application', 1500, '45 mins', 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&q=80'),
('Acrylic Nails', 'Nail Studio', 'Durable acrylic nail extensions', 2500, '90 mins', 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&q=80'),
('Nail Extensions', 'Nail Studio', 'Professional nail extension application', 2200, '75 mins', 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&q=80'),
('Nail Art (Basic)', 'Nail Studio', 'Creative nail art designs', 800, '30 mins', 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&q=80'),
('Nail Art (Premium)', 'Nail Studio', 'Intricate premium nail art designs', 1500, '45 mins', 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&q=80'),
('French Nails', 'Nail Studio', 'Classic French manicure style', 1200, '45 mins', 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&q=80'),
('Cuticle Care', 'Nail Studio', 'Professional cuticle treatment and care', 500, '20 mins', 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&q=80'),

-- 6. WAXING & HAIR REMOVAL
('Full Body Wax', 'Waxing & Hair Removal', 'Complete body hair removal treatment', 3500, '90 mins', 'https://images.unsplash.com/photo-1560750588-73207b1ef5b8?auto=format&fit=crop&q=80'),
('Half Body Wax', 'Waxing & Hair Removal', 'Upper or lower body waxing', 2000, '60 mins', 'https://images.unsplash.com/photo-1560750588-73207b1ef5b8?auto=format&fit=crop&q=80'),
('Bikini Wax', 'Waxing & Hair Removal', 'Bikini area hair removal', 1200, '30 mins', 'https://images.unsplash.com/photo-1560750588-73207b1ef5b8?auto=format&fit=crop&q=80'),
('Brazilian Wax', 'Waxing & Hair Removal', 'Complete intimate area hair removal', 1800, '45 mins', 'https://images.unsplash.com/photo-1560750588-73207b1ef5b8?auto=format&fit=crop&q=80'),
('Underarm Wax', 'Waxing & Hair Removal', 'Underarm hair removal', 300, '15 mins', 'https://images.unsplash.com/photo-1560750588-73207b1ef5b8?auto=format&fit=crop&q=80'),
('Leg Wax', 'Waxing & Hair Removal', 'Full leg hair removal', 1200, '45 mins', 'https://images.unsplash.com/photo-1560750588-73207b1ef5b8?auto=format&fit=crop&q=80'),
('Arm Wax', 'Waxing & Hair Removal', 'Full arm hair removal', 800, '30 mins', 'https://images.unsplash.com/photo-1560750588-73207b1ef5b8?auto=format&fit=crop&q=80'),
('Face Wax', 'Waxing & Hair Removal', 'Facial hair removal', 400, '20 mins', 'https://images.unsplash.com/photo-1560750588-73207b1ef5b8?auto=format&fit=crop&q=80'),
('Chocolate Wax', 'Waxing & Hair Removal', 'Gentle chocolate-based waxing', 1500, '45 mins', 'https://images.unsplash.com/photo-1560750588-73207b1ef5b8?auto=format&fit=crop&q=80'),
('Rica Wax', 'Waxing & Hair Removal', 'Premium Rica wax for sensitive skin', 1800, '45 mins', 'https://images.unsplash.com/photo-1560750588-73207b1ef5b8?auto=format&fit=crop&q=80'),
('Honey Wax', 'Waxing & Hair Removal', 'Natural honey-based waxing', 1200, '45 mins', 'https://images.unsplash.com/photo-1560750588-73207b1ef5b8?auto=format&fit=crop&q=80'),
('Threading', 'Waxing & Hair Removal', 'Precise hair removal using thread', 200, '15 mins', 'https://images.unsplash.com/photo-1560750588-73207b1ef5b8?auto=format&fit=crop&q=80'),

-- 7. MAKEUP & BRIDAL STUDIO
('Party Makeup', 'Makeup & Bridal Studio', 'Glamorous makeup for parties and events', 3500, '60 mins', 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&q=80'),
('HD Makeup', 'Makeup & Bridal Studio', 'High-definition makeup for special occasions', 4500, '75 mins', 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&q=80'),
('Airbrush Makeup', 'Makeup & Bridal Studio', 'Flawless airbrush makeup application', 5500, '75 mins', 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&q=80'),
('Bridal Makeup', 'Makeup & Bridal Studio', 'Complete bridal makeup package', 12000, '120 mins', 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&q=80'),
('Engagement Makeup', 'Makeup & Bridal Studio', 'Elegant makeup for engagement ceremony', 8000, '90 mins', 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&q=80'),
('Reception Makeup', 'Makeup & Bridal Studio', 'Stunning makeup for reception events', 10000, '90 mins', 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&q=80'),
('Eye Makeup', 'Makeup & Bridal Studio', 'Professional eye makeup application', 1500, '30 mins', 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&q=80'),
('Saree Draping', 'Makeup & Bridal Studio', 'Professional saree draping service', 1500, '30 mins', 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80'),
('Hairstyling for Events', 'Makeup & Bridal Studio', 'Creative hairstyling for special occasions', 2500, '45 mins', 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80'),
('Bridal Packages', 'Makeup & Bridal Studio', 'Complete bridal beauty package', 25000, '240 mins', 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&q=80'),
('Pre-Bridal Packages', 'Makeup & Bridal Studio', 'Pre-wedding beauty preparation package', 18000, '180 mins', 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&q=80'),

-- 8. EYE & BEAUTY ENHANCEMENTS
('Eyebrow Threading', 'Eye & Beauty Enhancements', 'Precise eyebrow shaping using thread', 150, '15 mins', 'https://images.unsplash.com/photo-1560750588-73207b1ef5b8?auto=format&fit=crop&q=80'),
('Eyebrow Shaping', 'Eye & Beauty Enhancements', 'Professional eyebrow shaping and grooming', 300, '20 mins', 'https://images.unsplash.com/photo-1560750588-73207b1ef5b8?auto=format&fit=crop&q=80'),
('Eyebrow Tinting', 'Eye & Beauty Enhancements', 'Semi-permanent eyebrow coloring', 800, '30 mins', 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&q=80'),
('Eyelash Extensions', 'Eye & Beauty Enhancements', 'Individual lash extensions for fuller lashes', 3500, '90 mins', 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&q=80'),
('Eyelash Lifting', 'Eye & Beauty Enhancements', 'Semi-permanent lash curl treatment', 2500, '60 mins', 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&q=80'),
('Eyelash Tinting', 'Eye & Beauty Enhancements', 'Lash coloring for darker, defined lashes', 1000, '30 mins', 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&q=80'),
('Eyebrow Microblading', 'Eye & Beauty Enhancements', 'Semi-permanent eyebrow tattooing', 8500, '120 mins', 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&q=80'),

-- 9. WELLNESS THERAPIES (Special Wellness Therapies)
('Aromatherapy', 'Wellness Therapies', 'Therapeutic essential oil treatment for mind-body wellness', 2500, '60 mins', 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80'),
('Herbal Therapy', 'Wellness Therapies', 'Natural herbal treatments for holistic healing', 2800, '75 mins', 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80'),
('Stress Management Therapy', 'Wellness Therapies', 'Comprehensive treatment to manage and reduce stress', 3200, '90 mins', 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&q=80'),
('Relaxation Therapy', 'Wellness Therapies', 'Multi-sensory relaxation experience', 2800, '75 mins', 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&q=80'),
('Skin Rejuvenation Therapy', 'Wellness Therapies', 'Advanced skin renewal and anti-aging treatment', 4500, '90 mins', 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80'),
('Anti-Pigmentation Therapy', 'Wellness Therapies', 'Specialized treatment to reduce dark spots and pigmentation', 3800, '75 mins', 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&q=80'),
('Detox Therapy', 'Wellness Therapies', 'Full body detoxification and cleansing treatment', 4200, '90 mins', 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&q=80');

-- Verify insertion
SELECT category, COUNT(*) as service_count FROM services GROUP BY category ORDER BY category;
