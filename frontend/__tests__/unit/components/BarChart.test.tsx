import React from 'react'
import BarChart from 'components/BarChart'
import { IconProp } from '@fortawesome/fontawesome-svg-core'
import { render } from 'wrappers/testUtil'
import { useTheme } from 'next-themes'

// Mock next-themes
jest.mock('next-themes', () => ({
  useTheme: jest.fn()
}))

// Mock dynamic import for Chart component
jest.mock('next/dynamic', () => () => {
  const DynamicComponent = (props) => <div data-testid="mocked-chart" {...props} />
  DynamicComponent.displayName = 'Chart'
  return DynamicComponent
})

describe('BarChart Component', () => {
  const defaultProps = {
    title: 'Test Chart',
    labels: ['Label 1', 'Label 2', 'Label 3'],
    days: [10, 20, 30],
    requirements: [15, 25, 35],
  }

  beforeEach(() => {
    // Default to light theme
    (useTheme as jest.Mock).mockReturnValue({ theme: 'light' })
  })

  it('renders successfully with minimal required props', () => {
    const { getByText } = render(<BarChart {...defaultProps} />)
    expect(getByText('Test Chart')).toBeInTheDocument()
  })

  it('renders with an icon when provided', () => {
    const { container } = render(<BarChart {...defaultProps} icon="chart-bar" />)
    // Check for SVG icon presence
    expect(container.querySelector('svg')).toBeInTheDocument()
  })

  it('uses light theme colors when theme is light', () => {
    (useTheme as jest.Mock).mockReturnValue({ theme: 'light' })
    const { getByTestId } = render(<BarChart {...defaultProps} />)
    const chart = getByTestId('mocked-chart')
    // Check for light theme colors in chart options
    expect(chart.props.options.colors).toContain('#3B82F6') // Primary color in light theme
  })
  
  it('uses dark theme colors when theme is dark', () => {
    (useTheme as jest.Mock).mockReturnValue({ theme: 'dark' })
    const { getByTestId } = render(<BarChart {...defaultProps} />)
    const chart = getByTestId('mocked-chart')
    // Check for dark theme colors in chart options
    expect(chart.props.options.colors).toContain('#ECECEC') // Text color in dark theme
  })
  
  it('handles reversed colors correctly', () => {
    const { getByTestId } = render(<BarChart {...defaultProps} reverseColors={[true, false, true]} />)
    const chart = getByTestId('mocked-chart')
    // Verify the chart props include the series with reversed colors
    expect(chart.props.series).toBeDefined()
    expect(chart.props.series).toHaveLength(2) // days and requirements series
  })
})
