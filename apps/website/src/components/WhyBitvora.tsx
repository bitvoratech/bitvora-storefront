"use client";

import { IconCheck, IconX, IconPalette, IconBolt, IconShieldCheck, IconBrandWhatsapp } from '@tabler/icons-react'
import Image from 'next/image'
import { motion } from 'motion/react'
import { fadeUp, slideInLeft, slideInRight, staggerContainer, viewport } from '../lib/motion'

const PILLARS = [
  {
    icon: IconPalette,
    image: '/feature/veloura-store.webp',
    tag: 'Real branding',
    title: 'Your store looks like your business, not a rented template.',
    body: 'Veloura & Co shows how a merchant can bring a distinct beauty brand online: its own logo, warm neutral palette, product photography, categories and brand story. Bitvora Stores gives merchants the tools to shape a storefront around their own identity.',
    imageAlt: 'Veloura & Co branded skincare storefront homepage',
  },
  {
    icon: IconBrandWhatsapp,
    image: '/feature/veloura-product.webp',
    tag: 'Sell where you already sell',
    title: "WhatsApp isn't an afterthought — it's built into the shopping journey.",
    body: 'The Veloura product page puts the buying options in context: product details, price, stock status, quantity, Buy now, Add to cart and an option to order via WhatsApp. Customers can choose the way they want to complete an order.',
    imageAlt: 'Veloura & Co Evening Wind-Down Duo product page with WhatsApp ordering',
  },
  {
    icon: IconBolt,
    image: '/feature/veloura-store.webp',
    tag: 'A real storefront, not a mockup',
    title: 'See the actual shopping experience your customers get.',
    body: 'The demo includes a branded homepage, collection tiles, product cards, category filters, product pricing and an About section. This is a live example of the customer-facing experience merchants can create with Bitvora Stores.',
    imageAlt: 'Veloura & Co storefront showing collections and product cards',
  },
  {
    icon: IconShieldCheck,
    image: '/feature/veloura-product.webp',
    tag: 'A clearer buying experience',
    title: 'Product information and buying options customers can understand.',
    body: 'The product page presents the product name, price, availability, description, size, quantity controls and purchase actions together. The result is a more complete product experience than a simple product photo and contact number.',
    imageAlt: 'Veloura & Co product details, availability and purchase controls',
  },
]

const COMPARISON = [
  { us: 'Branding and storefront sections merchants can customize', them: 'Generic templates everyone shares' },
  { us: 'WhatsApp ordering alongside cart and checkout actions', them: 'WhatsApp treated as a separate afterthought' },
  { us: 'A real product catalogue with categories and filters', them: 'A basic list of products' },
  { us: 'Clear product details, availability and purchase options', them: 'Incomplete product information' },
]

export function WhyBitvora() {
  return (
    <section className="bg-paper-dim py-16 sm:py-24 md:py-32">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="mx-auto mb-20 max-w-[680px] text-center"
        >
          <motion.span variants={fadeUp} className="mb-3 block text-[12.5px] font-bold uppercase tracking-widest text-pepper-600">
            Why Bitvora Stores
          </motion.span>
          <motion.h2 variants={fadeUp} className="mb-5 font-display text-3xl font-bold md:text-5xl leading-tight">
            We didn&apos;t build another generic store builder.
          </motion.h2>
          <motion.p variants={fadeUp} className="text-[17px] leading-relaxed text-ink-soft">
            Take a look at a real Bitvora-powered store. Veloura &amp; Co brings its own identity, product catalogue and customer buying experience together in one storefront.
          </motion.p>
        </motion.div>

        <div className="mb-24 space-y-16 md:space-y-24">
          {PILLARS.map((pillar, i) => {
            const reversed = i % 2 === 1
            const textVariant = reversed ? slideInRight : slideInLeft
            const imageVariant = reversed ? slideInLeft : slideInRight

            return (
              <motion.div
                key={pillar.tag}
                variants={staggerContainer(0.1)}
                initial="hidden"
                whileInView="show"
                viewport={viewport}
                className={`grid items-center gap-10 md:grid-cols-2 ${reversed ? 'md:[&>*:first-child]:order-2' : ''}`}
              >
                <motion.div variants={textVariant}>
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-900 text-marigold-500">
                    <pillar.icon size={20} />
                  </div>
                  <span className="mb-2 block text-[12px] font-bold uppercase tracking-widest text-pepper-600">{pillar.tag}</span>
                  <h3 className="mb-4 font-display text-2xl font-bold leading-tight md:text-3xl">{pillar.title}</h3>
                  <p className="text-[15.5px] leading-relaxed text-ink-soft">{pillar.body}</p>
                </motion.div>
                <motion.div variants={imageVariant} className="overflow-hidden rounded-2xl border border-sand-300 bg-paper shadow-sm">
                  <Image
                    src={pillar.image}
                    alt={pillar.imageAlt}
                    width={1100}
                    height={900}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="h-auto w-full object-cover"
                  />
                </motion.div>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="mx-auto max-w-[900px]"
        >
          <motion.h3 variants={fadeUp} className="mb-8 text-center font-display text-2xl font-bold md:text-3xl">
            Side by side, it&apos;s not close.
          </motion.h3>
          <motion.div variants={fadeUp} className="overflow-hidden rounded-2xl border border-sand-300 bg-paper">
            <div className="grid grid-cols-2 border-b border-sand-300">
              <div className="border-r border-sand-300 p-4 text-center font-display font-semibold text-indigo-900">Bitvora Stores</div>
              <div className="p-4 text-center font-display font-semibold text-ink-soft">Typical store builders</div>
            </div>
            {COMPARISON.map((row, i) => (
              <motion.div key={i} variants={fadeUp} className={`grid grid-cols-2 ${i !== COMPARISON.length - 1 ? 'border-b border-sand-300' : ''}`}>
                <div className="flex items-start gap-2 border-r border-sand-300 p-4">
                  <IconCheck size={18} className="mt-0.5 shrink-0 text-palm-600" />
                  <span className="text-[14px] text-ink">{row.us}</span>
                </div>
                <div className="flex items-start gap-2 p-4">
                  <IconX size={18} className="mt-0.5 shrink-0 text-pepper-600" />
                  <span className="text-[14px] text-ink-soft">{row.them}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
