import type { Metadata } from 'next'
import ToolPageLayout from '@/components/layout/ToolPageLayout'
import ComingSoon from '@/components/ui/ComingSoon'

export const metadata: Metadata = {
    title: 'Self-Employment Tax Calculator',
    robots: { index: false, follow: true },
}


export default function GasTaxPillarPage() {

    return (
        <>
            <ToolPageLayout>
                <ComingSoon title='Self Employment Tax Calculator' description='Calculate US self employment tax instantly for any state. Select a state rate below
                        for a quick estimate, or choose your state from the directory for exact
                        county-level rates and local breakdowns.' >
                </ComingSoon>
            </ToolPageLayout>
        </>
    )
}